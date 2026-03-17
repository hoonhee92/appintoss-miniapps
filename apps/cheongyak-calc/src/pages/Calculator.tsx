import { useState } from 'react';
import { calculateScore } from '../utils/score';
import type { ScoreLevel } from '../utils/score';

const TOSS_BLUE = '#3182F6';

const LEVEL_INFO: Record<ScoreLevel, { label: string; color: string; description: string }> = {
  low: {
    label: '낮음',
    color: '#FF3B30',
    description: '경쟁이 치열한 단지는 어려울 수 있어요. 가점을 높이는 방법을 찾아보세요.',
  },
  fair: {
    label: '보통',
    color: '#FF9500',
    description: '일반 청약에 도전할 수 있는 수준이에요. 꾸준히 가점을 쌓아가세요.',
  },
  good: {
    label: '양호',
    color: '#00C37D',
    description: '웬만한 청약에 충분한 경쟁력을 갖추고 있어요.',
  },
  high: {
    label: '높음',
    color: TOSS_BLUE,
    description: '높은 가점으로 당첨 가능성이 높아요. 원하는 단지에 청약해보세요.',
  },
};

function formatSubscription(months: number): string {
  if (months === 0) return '6개월 미만';
  if (months < 12) return `${months}개월`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  const suffix = months >= 180 ? ' 이상' : '';
  if (rem === 0) return `${years}년${suffix}`;
  return `${years}년 ${rem}개월`;
}

function fillPercent(value: number, min: number, max: number): string {
  return `${((value - min) / (max - min)) * 100}%`;
}

export default function Calculator() {
  const [homelessYears, setHomelessYears] = useState(0);
  const [dependents, setDependents] = useState(0);
  const [subscriptionMonths, setSubscriptionMonths] = useState(0);

  const result = calculateScore({ homelessYears, dependents, subscriptionMonths });
  const levelInfo = LEVEL_INFO[result.level];
  const percentage = Math.round((result.total / 84) * 100);

  return (
    <div className="calc-container">
      <header className="calc-header">
        <h1 className="calc-title">청약 가점 계산기</h1>
        <p className="calc-subtitle">나의 청약 가점을 확인해보세요</p>
      </header>

      <div className="calc-sections">
        {/* 무주택 기간 */}
        <div className="calc-section">
          <div className="section-header">
            <span className="section-label">무주택 기간</span>
            <span className="section-score">
              <span className="score-current">{result.homelessScore}</span>
              <span className="score-max"> / 32점</span>
            </span>
          </div>
          <div className="section-value">
            {homelessYears >= 15 ? '15년 이상' : `${homelessYears}년`}
          </div>
          <div className="slider-wrap">
            <input
              type="range"
              min={0}
              max={15}
              step={1}
              value={homelessYears}
              onChange={(e) => setHomelessYears(Number(e.target.value))}
              className="toss-range"
              style={{ '--fill': fillPercent(homelessYears, 0, 15) } as React.CSSProperties}
            />
            <div className="slider-labels">
              <span>0년</span>
              <span>15년+</span>
            </div>
          </div>
        </div>

        {/* 부양가족 수 */}
        <div className="calc-section">
          <div className="section-header">
            <span className="section-label">부양가족 수</span>
            <span className="section-score">
              <span className="score-current">{result.dependentsScore}</span>
              <span className="score-max"> / 35점</span>
            </span>
          </div>
          <div className="dep-grid">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                className={`dep-btn${dependents === n ? ' dep-btn--active' : ''}`}
                onClick={() => setDependents(n)}
              >
                {n === 6 ? '6+명' : `${n}명`}
              </button>
            ))}
          </div>
        </div>

        {/* 청약통장 가입기간 */}
        <div className="calc-section">
          <div className="section-header">
            <span className="section-label">청약통장 가입기간</span>
            <span className="section-score">
              <span className="score-current">{result.subscriptionScore}</span>
              <span className="score-max"> / 17점</span>
            </span>
          </div>
          <div className="section-value">{formatSubscription(subscriptionMonths)}</div>
          <div className="slider-wrap">
            <input
              type="range"
              min={0}
              max={180}
              step={6}
              value={subscriptionMonths}
              onChange={(e) => setSubscriptionMonths(Number(e.target.value))}
              className="toss-range"
              style={{ '--fill': fillPercent(subscriptionMonths, 0, 180) } as React.CSSProperties}
            />
            <div className="slider-labels">
              <span>0</span>
              <span>15년+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Score Result */}
      <div className="score-result">
        <div className="score-result-label">내 청약 가점</div>
        <div className="score-result-total">
          <span className="score-big">{result.total}</span>
          <span className="score-unit">점</span>
          <span className="score-out"> / 84점</span>
        </div>

        <div className="score-bar-track">
          <div
            className="score-bar-fill"
            style={{ width: `${percentage}%`, backgroundColor: levelInfo.color }}
          />
        </div>

        <div className="score-breakdown">
          <span className="score-item-chip">무주택 {result.homelessScore}점</span>
          <span className="score-item-chip">부양가족 {result.dependentsScore}점</span>
          <span className="score-item-chip">통장 {result.subscriptionScore}점</span>
        </div>

        <div
          className="score-level-badge"
          style={{ backgroundColor: levelInfo.color + '1A', color: levelInfo.color }}
        >
          {levelInfo.label} ({percentage}%)
        </div>
        <p className="score-description">{levelInfo.description}</p>
      </div>
    </div>
  );
}
