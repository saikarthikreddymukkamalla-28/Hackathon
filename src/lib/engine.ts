import type {
  Reel,
  UserInteraction,
  InterestCluster,
  InterestClusterId,
  Recommendation,
  RecommendationReason,
  ScoreBreakdown,
  AnalyticsEvent,
} from './types';

export const CLUSTER_LABELS: Record<InterestClusterId, string> = {
  'software-engineering': 'Software Engineering',
  'artificial-intelligence': 'Artificial Intelligence',
  'developer-career': 'Developer Career',
  dsa: 'DSA & Programming',
  hardware: 'Hardware',
  cybersecurity: 'Cybersecurity',
  cloud: 'Cloud',
};

// Initial interest profile (seeded from the demo narrative)
export const INITIAL_CLUSTERS: InterestCluster[] = [
  { id: 'software-engineering', label: 'Software Engineering', weight: 92, confidence: 'High' },
  { id: 'artificial-intelligence', label: 'Artificial Intelligence', weight: 84, confidence: 'High' },
  { id: 'developer-career', label: 'Developer Career', weight: 76, confidence: 'High' },
  { id: 'dsa', label: 'DSA & Programming', weight: 71, confidence: 'Medium' },
  { id: 'hardware', label: 'Hardware', weight: 61, confidence: 'Medium' },
  { id: 'cloud', label: 'Cloud', weight: 57, confidence: 'Medium' },
  { id: 'cybersecurity', label: 'Cybersecurity', weight: 42, confidence: 'Low' },
];

export function confidenceFromWeight(w: number): 'Low' | 'Medium' | 'High' {
  if (w >= 70) return 'High';
  if (w >= 50) return 'Medium';
  return 'Low';
}

// --- Interest profile computation from interactions ---

export function computeInterestProfile(
  interactions: UserInteraction[],
  reels: Reel[]
): InterestCluster[] {
  const weights: Record<InterestClusterId, number> = {
    'software-engineering': 0,
    'artificial-intelligence': 0,
    'developer-career': 0,
    dsa: 0,
    hardware: 0,
    cybersecurity: 0,
    cloud: 0,
  };

  const reelMap = new Map(reels.map((r) => [r.id, r]));

  for (const ix of interactions) {
    const reel = reelMap.get(ix.reelId);
    if (!reel) continue;

    const progressFactor = Math.min(1, ix.progress / 100);
    let behaviorMultiplier = 1;
    if (ix.type === 'like') behaviorMultiplier = 1.6;
    else if (ix.type === 'save') behaviorMultiplier = 1.8;
    else if (ix.type === 'not-interested') behaviorMultiplier = -1.2;
    else if (ix.type === 'watch') behaviorMultiplier = 1 + progressFactor;

    for (const [clusterId, signal] of Object.entries(reel.signals) as [InterestClusterId, number][]) {
      weights[clusterId] += signal * behaviorMultiplier * 10;
    }
  }

  // Normalize to 0-100 relative to the max
  const max = Math.max(...Object.values(weights), 1);
  const clusters: InterestCluster[] = (Object.keys(weights) as InterestClusterId[]).map((id) => {
    const raw = weights[id];
    const weight = Math.round((raw / max) * 100);
    return {
      id,
      label: CLUSTER_LABELS[id],
      weight: Math.max(0, Math.min(100, weight)),
      confidence: confidenceFromWeight(weight),
    };
  });

  return clusters.sort((a, b) => b.weight - a.weight);
}

// --- Java Trap detection ---

// The Java Trap: a keyword matcher would recommend "More Java" from a Java meme.
// TechScroll AI combines multiple behavioral signals to infer the broader
// "Software Engineering / Technology" cluster instead.
export interface JavaTrapResult {
  keywordRecommendation: string;
  aiInferredCluster: string;
  aiRecommendation: string;
  signals: { reel: string; signal: string }[];
}

export function detectJavaTrap(reels: Reel[]): JavaTrapResult {
  const javaReel = reels.find((r) => r.topic === 'Java');
  const seReel = reels.find((r) => r.topic === 'Software Engineering');
  const interviewReel = reels.find((r) => r.topic === 'DSA / Coding Interview');
  const hardwareReel = reels.find((r) => r.topic === 'Developer Hardware');

  return {
    keywordRecommendation: 'More Java Reels',
    aiInferredCluster: 'Software Engineering / Technology',
    aiRecommendation: 'How HashMaps Actually Work',
    signals: [
      { reel: javaReel?.title ?? 'Java Meme', signal: 'Programming Signal' },
      { reel: seReel?.title ?? 'Software Engineer Lifestyle', signal: 'Career Signal' },
      { reel: interviewReel?.title ?? 'Coding Interview', signal: 'DSA Signal' },
      { reel: hardwareReel?.title ?? 'Laptop Comparison', signal: 'Technology Signal' },
    ],
  };
}

// --- Hype Guard ---

export interface HypeResult {
  isHype: boolean;
  hypeScore: number;
  reason: string;
  betterAlternative: string;
  betterReason: string;
}

export function evaluateHype(reel: Reel, allReels: Reel[]): HypeResult {
  const isHype = reel.hypeScore >= 70;
  const alternative = allReels.find(
    (r) =>
      r.id !== reel.id &&
      r.hypeScore < 30 &&
      r.educationalValue > 80 &&
      Object.keys(reel.signals).some((k) => r.signals[k as InterestClusterId] !== undefined)
  );

  return {
    isHype,
    hypeScore: reel.hypeScore,
    reason:
      'Contains exaggerated career claims without demonstrating technical depth.',
    betterAlternative: alternative?.title ?? 'How LLMs Actually Generate Code',
    betterReason:
      'Provides deeper technical understanding instead of unsupported career claims.',
  };
}

// --- Recommendation scoring ---

const WEIGHTS = {
  similarity: 0.35,
  behavior: 0.2,
  educationalValue: 0.2,
  careerRelevance: 0.15,
  novelty: 0.1,
  hypePenalty: 0.3,
};

export function scoreBreakdown(
  reel: Reel,
  clusters: InterestCluster[],
  interactions: UserInteraction[],
  watchedIds: Set<string>,
  reelMap?: Map<string, Reel>
): ScoreBreakdown {
  // Similarity: signal overlap weighted by cluster strength
  let simRaw = 0;
  for (const [clusterId, signal] of Object.entries(reel.signals) as [InterestClusterId, number][]) {
    const cluster = clusters.find((c) => c.id === clusterId);
    if (cluster) simRaw += signal * (cluster.weight / 100);
  }
  simRaw = Math.min(1, simRaw);
  const similarity = Math.round(simRaw * 100 * WEIGHTS.similarity);

  // Behavior: interaction strength with reels sharing related topics
  const lookup = reelMap ?? new Map<string, Reel>();
  let behaviorScore = 0;
  for (const ix of interactions) {
    const ir = lookup.get(ix.reelId);
    if (!ir) continue;
    const shared = ir.relatedTopics.some((t) => reel.relatedTopics.includes(t));
    if (!shared) continue;
    if (ix.type === 'like') behaviorScore += 0.3;
    else if (ix.type === 'save') behaviorScore += 0.35;
    else if (ix.type === 'not-interested') behaviorScore -= 0.2;
    else if (ix.type === 'watch') behaviorScore += 0.15 * (ix.progress / 100);
  }
  const behaviorRaw = Math.max(0, Math.min(1, behaviorScore));
  const behavior = Math.round(behaviorRaw * 100 * WEIGHTS.behavior);

  const educationalValue = Math.round((reel.educationalValue / 100) * 100 * WEIGHTS.educationalValue);
  const careerRelevance = Math.round((reel.careerRelevance / 100) * 100 * WEIGHTS.careerRelevance);

  // Novelty: lower if already watched
  const noveltyRaw = watchedIds.has(reel.id) ? 0.2 : 1;
  const novelty = Math.round(noveltyRaw * 100 * WEIGHTS.novelty);

  const hypePenalty = Math.round((reel.hypeScore / 100) * 100 * WEIGHTS.hypePenalty);

  const final = Math.max(
    0,
    Math.min(100, similarity + behavior + educationalValue + careerRelevance + novelty - hypePenalty)
  );

  return { similarity, behavior, educationalValue, careerRelevance, novelty, hypePenalty, final };
}

// --- Recommendation generation ---

export function generateRecommendations(
  candidateReels: Reel[],
  clusters: InterestCluster[],
  interactions: UserInteraction[],
  excludeIds: Set<string>,
  reelMap?: Map<string, Reel>
): Recommendation[] {
  const watchedIds = new Set(
    interactions.filter((ix) => ix.type === 'watch' && ix.progress >= 100).map((ix) => ix.reelId)
  );

  const lookup = reelMap ?? new Map<string, Reel>();

  const recs: Recommendation[] = candidateReels
    .filter((r) => !excludeIds.has(r.id))
    .map((reel) => {
      const breakdown = scoreBreakdown(reel, clusters, interactions, watchedIds, lookup);
      const match = breakdown.final;
      const confidence: 'Low' | 'Medium' | 'High' =
        match >= 80 ? 'High' : match >= 60 ? 'Medium' : 'Low';

      const reasons: RecommendationReason[] = [
        {
          label: 'Semantic Similarity',
          value: breakdown.similarity,
          detail: 'Overlap between reel signals and your inferred interest clusters.',
        },
        {
          label: 'Behavior',
          value: breakdown.behavior,
          detail: 'Strength of your past interactions with related topics.',
        },
        {
          label: 'Educational Value',
          value: breakdown.educationalValue,
          detail: 'Technical depth and learning potential of the content.',
        },
        {
          label: 'Career Relevance',
          value: breakdown.careerRelevance,
          detail: 'Alignment with developer career growth.',
        },
        {
          label: 'Novelty',
          value: breakdown.novelty,
          detail: 'Content you have not already watched.',
        },
      ];

      const topCluster = clusters[0]?.label ?? 'Software Engineering';
      const explanation = buildExplanation(reel, topCluster, breakdown);

      return {
        reel,
        match,
        confidence,
        reasons,
        hypePenalty: breakdown.hypePenalty,
        explanation,
      };
    })
    .sort((a, b) => b.match - a.match);

  return recs;
}

function buildExplanation(reel: Reel, topCluster: string, b: ScoreBreakdown): string {
  if (reel.hypeScore >= 70) {
    return `Despite topical relevance, this content carries a high hype signal (${reel.hypeScore}/100) and was deprioritized in favor of deeper technical content aligned with your ${topCluster} interest.`;
  }
  return `Your interactions indicate interest in ${topCluster}. This recommendation expands beyond surface-level topics while remaining strongly connected to your inferred interest cluster.`;
}

// --- Analytics helpers ---

export const DEMO_ACTIVITY_EVENTS: Omit<AnalyticsEvent, 'id' | 'timestamp'>[] = [
  { kind: 'analyze', message: 'Analyzed Reel #04' },
  { kind: 'detect', message: 'Detected Software Engineering signal' },
  { kind: 'reject', message: 'Java-only recommendation rejected' },
  { kind: 'infer', message: 'Broader interest cluster identified' },
  { kind: 'recommend', message: 'Generated DSA recommendation' },
  { kind: 'recommend', message: 'Confidence: 94%' },
];

export function makeEvent(
  kind: AnalyticsEvent['kind'],
  message: string
): AnalyticsEvent {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
    kind,
    message,
  };
}
