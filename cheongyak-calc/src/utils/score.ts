export interface ScoreInput {
  homelessYears: number;
  dependents: number;
  subscriptionMonths: number;
}

export type ScoreLevel = 'low' | 'average' | 'good' | 'excellent';

export interface ScoreResult {
  homeless: number;
  dependents: number;
  subscription: number;
  total: number;
  level: ScoreLevel;
  levelLabel: string;
  levelDesc: string;
  homelessYears: number;
  dependentsCount: number;
  subscriptionMonths: number;
}

/** 무주택 기간 점수 (최대 32점): 0년=2점, 1년=4점, 매년 2점, 15년이상=32점 */
export function calcHomelessScore(years: number): number {
  return Math.min((years + 1) * 2, 32);
}

/** 부양가족 점수 (최대 35점): 0명=5점, 1명=10점, 매 1명당 5점, 6명이상=35점 */
export function calcDependentsScore(count: number): number {
  return Math.min(count * 5 + 5, 35);
}

/** 청약통장 점수 (최대 17점): 6개월미만=1점, 6개월=2점, 매 6개월당 1점 */
export function calcSubscriptionScore(months: number): number {
  return Math.min(1 + Math.floor(months / 6), 17);
}

/** 총 점수 합산 */
export function calcTotal(h: number, d: number, s: number): number {
  return h + d + s;
}

export function calcScore(
  homelessYears: number,
  dependentsCount: number,
  subscriptionMonths: number
): ScoreResult {
  const homeless = calcHomelessScore(homelessYears);
  const dependents = calcDependentsScore(dependentsCount);
  const subscription = calcSubscriptionScore(subscriptionMonths);
  const total = homeless + dependents + subscription;

  let level: ScoreLevel;
  let levelLabel: string;
  let levelDesc: string;

  if (total <= 40) {
    level = 'low';
    levelLabel = '경쟁력 낮음';
    levelDesc = '가점을 쌓을 시간이 필요해요';
  } else if (total <= 55) {
    level = 'average';
    levelLabel = '평균 수준';
    levelDesc = '중소 규모 단지 도전해보세요';
  } else if (total <= 65) {
    level = 'good';
    levelLabel = '경쟁력 있음';
    levelDesc = '서울 외곽, 수도권 단지 충분히 노릴 수 있어요';
  } else {
    level = 'excellent';
    levelLabel = '상위 10%';
    levelDesc = '서울 도심 청약도 도전해볼 수 있어요';
  }

  return {
    homeless,
    dependents,
    subscription,
    total,
    level,
    levelLabel,
    levelDesc,
    homelessYears,
    dependentsCount,
    subscriptionMonths,
  };
}
