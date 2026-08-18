import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import type {
  Reel,
  UserInteraction,
  InterestCluster,
  Recommendation,
  AnalyticsEvent,
  InteractionType,
} from './types';
import { ALL_REELS, SEED_REELS } from './data';
import {
  INITIAL_CLUSTERS,
  computeInterestProfile,
  generateRecommendations,
  makeEvent,
} from './engine';

export interface Toast {
  id: string;
  message: string;
  kind: 'info' | 'success' | 'warning';
}

interface AppState {
  reels: Reel[];
  interactions: UserInteraction[];
  clusters: InterestCluster[];
  recommendations: Recommendation[];
  activity: AnalyticsEvent[];
  toasts: Toast[];
  likedIds: Set<string>;
  savedIds: Set<string>;
  notInterestedIds: Set<string>;
  watchProgress: Record<string, number>;
}

type Action =
  | { type: 'ADD_INTERACTION'; interaction: UserInteraction }
  | { type: 'SET_WATCH'; reelId: string; progress: number }
  | { type: 'TOGGLE_LIKE'; reelId: string }
  | { type: 'TOGGLE_SAVE'; reelId: string }
  | { type: 'MARK_NOT_INTERESTED'; reelId: string }
  | { type: 'PUSH_ACTIVITY'; event: AnalyticsEvent }
  | { type: 'PUSH_TOAST'; toast: Toast }
  | { type: 'DISMISS_TOAST'; id: string }
  | { type: 'SET_CLUSTERS'; clusters: InterestCluster[] }
  | { type: 'SET_RECS'; recs: Recommendation[] };

const SEED_INTERACTIONS: UserInteraction[] = SEED_REELS.map((r, i) => ({
  reelId: r.id,
  type: 'watch' as InteractionType,
  progress: r.initialWatch ?? 0,
  timestamp: Date.now() - (SEED_REELS.length - i) * 1000,
}));

const SEED_WATCH: Record<string, number> = Object.fromEntries(
  SEED_REELS.map((r) => [r.id, r.initialWatch ?? 0])
);

const initialState: AppState = {
  reels: ALL_REELS,
  interactions: SEED_INTERACTIONS,
  clusters: INITIAL_CLUSTERS,
  recommendations: [],
  activity: [],
  toasts: [],
  likedIds: new Set<string>(),
  savedIds: new Set<string>(),
  notInterestedIds: new Set<string>(),
  watchProgress: SEED_WATCH,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_INTERACTION':
      return { ...state, interactions: [...state.interactions, action.interaction] };
    case 'SET_WATCH': {
      const next = { ...state.watchProgress, [action.reelId]: action.progress };
      return { ...state, watchProgress: next };
    }
    case 'TOGGLE_LIKE': {
      const next = new Set(state.likedIds);
      if (next.has(action.reelId)) next.delete(action.reelId);
      else next.add(action.reelId);
      return { ...state, likedIds: next };
    }
    case 'TOGGLE_SAVE': {
      const next = new Set(state.savedIds);
      if (next.has(action.reelId)) next.delete(action.reelId);
      else next.add(action.reelId);
      return { ...state, savedIds: next };
    }
    case 'MARK_NOT_INTERESTED': {
      const next = new Set(state.notInterestedIds);
      next.add(action.reelId);
      return { ...state, notInterestedIds: next };
    }
    case 'PUSH_ACTIVITY':
      return { ...state, activity: [...state.activity.slice(-49), action.event] };
    case 'PUSH_TOAST':
      return { ...state, toasts: [...state.toasts, action.toast] };
    case 'DISMISS_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };
    case 'SET_CLUSTERS':
      return { ...state, clusters: action.clusters };
    case 'SET_RECS':
      return { ...state, recommendations: action.recs };
    default:
      return state;
  }
}

interface AppContextValue extends AppState {
  recordInteraction: (reelId: string, type: InteractionType, progress?: number) => void;
  setWatchProgress: (reelId: string, progress: number) => void;
  toggleLike: (reelId: string) => void;
  toggleSave: (reelId: string) => void;
  markNotInterested: (reelId: string) => void;
  pushActivity: (kind: AnalyticsEvent['kind'], message: string) => void;
  pushToast: (message: string, kind?: Toast['kind']) => void;
  dismissToast: (id: string) => void;
  recompute: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const reelMap = useMemo(() => new Map(ALL_REELS.map((r) => [r.id, r])), []);
  const recalcLock = useRef(false);

  const pushActivity = useCallback((kind: AnalyticsEvent['kind'], message: string) => {
    dispatch({ type: 'PUSH_ACTIVITY', event: makeEvent(kind, message) });
  }, []);

  const pushToast = useCallback((message: string, kind: Toast['kind'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    dispatch({ type: 'PUSH_TOAST', toast: { id, message, kind } });
    setTimeout(() => dispatch({ type: 'DISMISS_TOAST', id }), 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    dispatch({ type: 'DISMISS_TOAST', id });
  }, []);

  const recompute = useCallback(() => {
    if (recalcLock.current) return;
    recalcLock.current = true;
    // compute on next tick to batch
    setTimeout(() => {
      recalcLock.current = false;
    }, 0);
    const clusters = computeInterestProfile(state.interactions, ALL_REELS);
    dispatch({ type: 'SET_CLUSTERS', clusters });
    const exclude = new Set<string>([
      ...state.notInterestedIds,
      ...state.interactions
        .filter((ix) => ix.type === 'watch' && ix.progress >= 100)
        .map((ix) => ix.reelId),
    ]);
    const recs = generateRecommendations(ALL_REELS, clusters, state.interactions, exclude, reelMap);
    dispatch({ type: 'SET_RECS', recs: recs.slice(0, 6) });
  }, [state.interactions, state.notInterestedIds, reelMap]);

  const recordInteraction = useCallback(
    (reelId: string, type: InteractionType, progress = 100) => {
      const reel = reelMap.get(reelId);
      const interaction: UserInteraction = {
        reelId,
        type,
        progress,
        timestamp: Date.now(),
      };
      dispatch({ type: 'ADD_INTERACTION', interaction });
      if (type === 'watch') dispatch({ type: 'SET_WATCH', reelId, progress });

      if (reel) {
        pushActivity('analyze', `Analyzed "${reel.title}"`);
        pushActivity('detect', `Detected ${reel.topic} signal`);
      }
      if (type === 'like') pushActivity('feedback', `Liked "${reel?.title}" — interest weight up`);
      if (type === 'save') pushActivity('feedback', `Saved "${reel?.title}" — long-term signal up`);
      if (type === 'not-interested')
        pushActivity('feedback', `Marked "${reel?.title}" not interested — weight down`);
      if (type === 'watch' && progress >= 100)
        pushActivity('infer', `Watch completion — behavioral signal increased`);

      // Recompute after a short delay so events stream in
      setTimeout(() => {
        const clusters = computeInterestProfile(
          [...state.interactions, interaction],
          ALL_REELS
        );
        dispatch({ type: 'SET_CLUSTERS', clusters });
        const exclude = new Set<string>([
          ...state.notInterestedIds,
          reelId,
          ...[...state.interactions, interaction]
            .filter((ix) => ix.type === 'watch' && ix.progress >= 100)
            .map((ix) => ix.reelId),
        ]);
        const recs = generateRecommendations(
          ALL_REELS,
          clusters,
          [...state.interactions, interaction],
          exclude,
          reelMap
        );
        dispatch({ type: 'SET_RECS', recs: recs.slice(0, 6) });
        if (type === 'watch' && progress >= 100)
          pushToast('AI updated your interest profile', 'success');
        else if (type !== 'watch') pushToast('AI updated your recommendations', 'info');
      }, 350);
    },
    [reelMap, state.interactions, state.notInterestedIds, pushActivity, pushToast]
  );

  const setWatchProgress = useCallback((reelId: string, progress: number) => {
    dispatch({ type: 'SET_WATCH', reelId, progress });
  }, []);

  const toggleLike = useCallback(
    (reelId: string) => {
      dispatch({ type: 'TOGGLE_LIKE', reelId });
      recordInteraction(reelId, 'like');
    },
    [recordInteraction]
  );

  const toggleSave = useCallback(
    (reelId: string) => {
      dispatch({ type: 'TOGGLE_SAVE', reelId });
      recordInteraction(reelId, 'save');
    },
    [recordInteraction]
  );

  const markNotInterested = useCallback(
    (reelId: string) => {
      dispatch({ type: 'MARK_NOT_INTERESTED', reelId });
      recordInteraction(reelId, 'not-interested');
    },
    [recordInteraction]
  );

  // Initialize recommendations once
  const initRef = useRef(false);
  if (!initRef.current) {
    initRef.current = true;
    const exclude = new Set<string>(
      SEED_INTERACTIONS.filter((ix) => ix.progress >= 100).map((ix) => ix.reelId)
    );
    const recs = generateRecommendations(
      ALL_REELS,
      INITIAL_CLUSTERS,
      SEED_INTERACTIONS,
      exclude,
      reelMap
    );
    state.recommendations = recs.slice(0, 6);
  }

  const value: AppContextValue = {
    ...state,
    recordInteraction,
    setWatchProgress,
    toggleLike,
    toggleSave,
    markNotInterested,
    pushActivity,
    pushToast,
    dismissToast,
    recompute,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// Re-export for convenience
export function useToast() {
  const { pushToast } = useApp();
  return pushToast;
}
