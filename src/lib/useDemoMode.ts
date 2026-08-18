import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '@/lib/store';
import { SEED_REELS } from '@/lib/data';
import { makeEvent } from '@/lib/engine';

export interface DemoStep {
  title: string;
  detail: string;
  kind: 'analyze' | 'detect' | 'reject' | 'infer' | 'recommend' | 'guard';
}

export const DEMO_STEPS: DemoStep[] = [
  { title: 'Load sample Reel interactions', detail: 'Reading 4 seeded reel interactions from your scroll history.', kind: 'analyze' },
  { title: 'Analyze content', detail: 'Parsing semantic attributes: topic, intent, technical depth, career relevance.', kind: 'analyze' },
  { title: 'Extract semantic signals', detail: 'Mapping each reel to interest-cluster contributions.', kind: 'detect' },
  { title: 'Detect programming interest', detail: 'Java meme → Programming Signal (0.70 → Software Engineering).', kind: 'detect' },
  { title: 'Detect career interest', detail: 'Software Engineer lifestyle → Career Signal (0.85 → Developer Career).', kind: 'detect' },
  { title: 'Detect hardware interest', detail: 'Laptop comparison → Technology Signal (0.90 → Hardware).', kind: 'detect' },
  { title: 'Detect broader Software Engineering interest', detail: 'Converging signals form the Software Engineering / Technology cluster.', kind: 'infer' },
  { title: 'Reject generic Java recommendation', detail: 'Keyword matcher would suggest "More Java Reels" — rejected.', kind: 'reject' },
  { title: 'Apply Hype Guard', detail: 'Filtering out hype-heavy content (e.g. "10 AI Tools That Will Get You a Job").', kind: 'guard' },
  { title: 'Generate DSA recommendation', detail: 'Scoring candidates against your inferred interest profile.', kind: 'recommend' },
  { title: 'Update interest profile', detail: 'Software Engineering 92%, AI 84%, Developer Career 76%, DSA 71%.', kind: 'infer' },
];

export interface DemoState {
  running: boolean;
  currentStep: number;
  speed: number; // multiplier
  finished: boolean;
}

export function useDemoMode() {
  const { pushActivity, pushToast, recordInteraction } = useApp();
  const [running, setRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [speed, setSpeed] = useState(1);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speedRef = useRef(1);
  speedRef.current = speed;

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const runStep = useCallback(
    (index: number) => {
      if (index >= DEMO_STEPS.length) {
        setRunning(false);
        setFinished(true);
        pushToast('Recommendation Ready — 92% Match', 'success');
        return;
      }
      const step = DEMO_STEPS[index];
      pushActivity(step.kind, step.title);
      setCurrentStep(index);
      const baseDelay = 1800;
      timerRef.current = setTimeout(() => runStep(index + 1), baseDelay / speedRef.current);
    },
    [pushActivity, pushToast]
  );

  const start = useCallback(() => {
    clearTimer();
    setFinished(false);
    setRunning(true);
    setCurrentStep(0);
    // Seed the interactions as the demo "loads" them
    SEED_REELS.slice(0, 4).forEach((r, i) => {
      setTimeout(() => recordInteraction(r.id, 'watch', r.initialWatch ?? 80), i * 120);
    });
    timerRef.current = setTimeout(() => runStep(0), 400);
  }, [recordInteraction, runStep]);

  const pause = useCallback(() => {
    clearTimer();
    setRunning(false);
  }, []);

  const resume = useCallback(() => {
    if (finished) return;
    setRunning(true);
    timerRef.current = setTimeout(() => runStep(currentStep + 1), 600 / speedRef.current);
  }, [currentStep, finished, runStep]);

  const stepForward = useCallback(() => {
    clearTimer();
    setRunning(false);
    if (currentStep + 1 < DEMO_STEPS.length) {
      const next = currentStep + 1;
      setCurrentStep(next);
      const step = DEMO_STEPS[next];
      pushActivity(step.kind, step.title);
      if (next === DEMO_STEPS.length - 1) {
        setFinished(true);
        pushToast('Recommendation Ready — 92% Match', 'success');
      }
    }
  }, [currentStep, pushActivity, pushToast]);

  const stepBack = useCallback(() => {
    clearTimer();
    setRunning(false);
    setFinished(false);
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  }, [currentStep]);

  const reset = useCallback(() => {
    clearTimer();
    setRunning(false);
    setCurrentStep(-1);
    setFinished(false);
  }, []);

  const changeSpeed = useCallback((s: number) => {
    setSpeed(s);
  }, []);

  useEffect(() => () => clearTimer(), []);

  return {
    running,
    currentStep,
    speed,
    finished,
    start,
    pause,
    resume,
    stepForward,
    stepBack,
    reset,
    changeSpeed,
  };
}

export function makeDemoEvent(kind: Parameters<typeof makeEvent>[0], message: string) {
  return makeEvent(kind, message);
}
