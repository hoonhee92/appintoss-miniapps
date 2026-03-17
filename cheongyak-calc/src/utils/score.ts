export interface ScoreInput {
  homelessYears: number;
  dependents: number;
  subscriptionMonths: number;
}

export type ScoreLevel = "low" | "fair" | "good" | "high";

export interface ScoreResult {
  homelessScore: number;
  dependentsScore: number;
  subscriptionScore: number;
  total: number;
  level: ScoreLevel;
}

/** 무주택 기간 점수: 1년당 2점, 15년 이상 32점 (최대 32점) */
export function calcHomelessScore(years: number): number {
  return years >= 15 ? 32 : years * 2;
}

/** 부양가족 수 점수: 0명=5점, 이후 1명당 5점, 최대 35점 */
export function calcDependentsScore(count: number): number {
  return Math.min(count * 5 + 5, 35);
}

/** 청약통장 가입기간 점수: 6개월당 1점, 최대 17점 (15년+) */
export function calcSubscriptionScore(months: number): number {
  return Math.min(1 + Math.floor(months / 6), 17);
}

/** 총 가점 합산 (최대 84점) */
export function calcTotal(h: number, d: number, s: number): number {
  return h + d + s;
}

function getScoreLevel(total: number): ScoreLevel {
  if (total <= 40) return "low";
  if (total <= 50) return "fair";
  if (total <= 60) return "good";
  return "high";
}

export function calculateScore(input: ScoreInput): ScoreResult {
  const homelessScore = calcHomelessScore(input.homelessYears);
  const dependentsScore = calcDependentsScore(input.dependents);
  const subscriptionScore = calcSubscriptionScore(input.subscriptionMonths);
  const total = calcTotal(homelessScore, dependentsScore, subscriptionScore);
  return {
    homelessScore,
    dependentsScore,
    subscriptionScore,
    total,
    level: getScoreLevel(total),
  };
}
