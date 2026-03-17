import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import { type ScoreResult, type ScoreLevel } from '../utils/score';

const fixedCTAStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: '100%',
  maxWidth: 480,
  paddingLeft: 20,
  paddingRight: 20,
  paddingTop: 12,
  paddingBottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
  background: 'white',
  boxShadow: '0 -1px 0 rgba(0,0,0,0.06)',
  zIndex: 100,
};

interface ResultProps {
  result: ScoreResult;
  onReset: () => void;
}

function getScoreColor(level: ScoreLevel): string {
  if (level === 'excellent') return '#05C072';
  if (level === 'good') return '#3182F6';
  if (level === 'average') return '#F4A423';
  return '#8B95A1';
}

function getLevelBadgeBg(level: ScoreLevel): string {
  if (level === 'excellent') return '#EDFAF4';
  if (level === 'good') return '#EEF5FF';
  if (level === 'average') return '#FFF8EC';
  return '#F2F4F6';
}

function formatMonths(months: number): string {
  if (months === 0) return '0개월';
  if (months >= 180) return '15년 이상';
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (years === 0) return `${rem}개월`;
  if (rem === 0) return `${years}년`;
  return `${years}년 ${rem}개월`;
}

export default function Result({ result, onReset }: ResultProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1200;
    const target = result.total;
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(target * eased));
      if (progress < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [result.total]);

  const scoreColor = getScoreColor(result.level);
  const badgeBg = getLevelBadgeBg(result.level);

  const breakdown = [
    { label: '무주택 기간', value: result.homelessYears >= 15 ? '15년 이상' : `${result.homelessYears}년`, score: result.homeless, max: 32 },
    { label: '부양가족 수', value: result.dependentsCount >= 6 ? '6명 이상' : `${result.dependentsCount}명`, score: result.dependents, max: 35 },
    { label: '청약통장 가입기간', value: formatMonths(result.subscriptionMonths), score: result.subscription, max: 17 },
  ];

  const tips = [
    { icon: '👨‍👩‍👧', text: '부양가족이 가장 중요해요', sub: '최대 35점 · 등록된 세대원 수로 결정돼요' },
    { icon: '🏡', text: '무주택 기간은 시간이 해결해줘요', sub: '최대 32점 · 매년 2점씩 자동으로 쌓여요' },
    { icon: '💳', text: '청약통장은 지금 당장 만들어요', sub: '최대 17점 · 가입만 해도 1점, 오래 유지할수록 유리해요' },
  ];

  return (
    <div className="page">
      <div className="page-body result-page">
        {/* 점수 영역 */}
        <div className="result-score-area">
          <p style={{ fontSize: 14, color: '#8B95A1', margin: '0 0 8px' }}>내 청약 가점</p>
          <div className="result-total-row">
            <span className="result-score-number" style={{ color: scoreColor }}>{displayScore}</span>
            <span className="result-score-unit">점</span>
            <span style={{
              fontSize: 14, fontWeight: 700, color: scoreColor,
              background: badgeBg, padding: '5px 12px', borderRadius: 20, marginLeft: 8,
            }}>
              {result.levelLabel}
            </span>
          </div>
          <p style={{ fontSize: 13, color: '#B0B8C1', margin: '4px 0 16px' }}>84점 만점</p>
          <div className="result-progress-track">
            <div className="result-progress-fill" style={{ width: `${(result.total / 84) * 100}%`, background: scoreColor }} />
          </div>
          <p style={{ fontSize: 14, color: '#4E5968', marginTop: 12 }}>{result.levelDesc}</p>
        </div>

        {/* 항목별 점수 */}
        <div style={{ marginTop: 32 }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: '#191F28', marginBottom: 12 }}>항목별 점수</p>
          <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #F2F4F6' }}>
            {breakdown.map((item, i) => (
              <div key={item.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '16px 20px',
                borderBottom: i < breakdown.length - 1 ? '1px solid #F2F4F6' : 'none',
                background: 'white',
              }}>
                <div>
                  <p style={{ fontSize: 15, fontWeight: 600, color: '#191F28', margin: '0 0 2px' }}>{item.label}</p>
                  <p style={{ fontSize: 13, color: '#8B95A1', margin: 0 }}>{item.value}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 18, fontWeight: 800, color: '#3182F6', margin: '0 0 2px' }}>{item.score}점</p>
                  <p style={{ fontSize: 12, color: '#B0B8C1', margin: 0 }}>/ {item.max}점</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 팁 */}
        <div className="score-guide">
          <p style={{ fontSize: 15, fontWeight: 700, color: '#191F28', marginBottom: 12 }}>가점 올리는 TIP</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {tips.map((tip) => (
              <div key={tip.text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ fontSize: 20, lineHeight: 1.4 }}>{tip.icon}</span>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#191F28', margin: '0 0 2px' }}>{tip.text}</p>
                  <p style={{ fontSize: 13, color: '#8B95A1', margin: 0 }}>{tip.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 80 }} />
      </div>

      <div style={fixedCTAStyle}>
        <button
          onClick={onReset}
          style={{
            width: '100%', padding: '17px 0', fontSize: 17, fontWeight: 700,
            color: '#191F28', background: '#F2F4F6', border: 'none', borderRadius: 12, cursor: 'pointer',
          }}
        >
          다시 계산하기
        </button>
      </div>
    </div>
  );
}
