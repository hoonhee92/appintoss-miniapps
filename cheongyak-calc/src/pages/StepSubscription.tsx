import type React from 'react';
import { useState } from 'react';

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

const btnStyle = (primary: boolean): React.CSSProperties => ({
  width: '100%', padding: '17px 0', fontSize: 17, fontWeight: 700,
  color: primary ? '#fff' : '#191F28',
  background: primary ? '#3182F6' : '#F2F4F6',
  border: 'none', borderRadius: 12, cursor: 'pointer',
});

interface StepSubscriptionProps {
  initialMonths: number;
  onNext: (months: number) => void;
  onBack: () => void;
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

export default function StepSubscription({ initialMonths, onNext, onBack }: StepSubscriptionProps) {
  const [months, setMonths] = useState(initialMonths);
  const score = Math.min(Math.floor(months / 6) + 1, 17);
  const fillPct = `${(months / 180) * 100}%`;

  return (
    <div className="page">
      <div className="step-header">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '100%' }} />
        </div>
        <div className="step-content-header">
          <p style={{ fontSize: 13, color: '#8B95A1', margin: 0 }}>3 / 3</p>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#191F28', margin: '12px 0 6px', letterSpacing: '-0.5px' }}>
            청약통장을 얼마나 됐나요?
          </h2>
          <p style={{ fontSize: 14, color: '#8B95A1', margin: 0 }}>
            주택청약종합저축 가입기간 기준이에요
          </p>
        </div>
      </div>

      <div className="page-body">
        <div className="slider-section">
          <div className="slider-value-row">
            <span style={{ fontSize: 28, fontWeight: 800, color: '#191F28' }}>{formatMonths(months)}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#3182F6', background: '#EEF5FF', padding: '4px 10px', borderRadius: 20 }}>
              {score}점 / 17점
            </span>
          </div>
          <div style={{ marginTop: 24 }}>
            <input
              type="range"
              className="toss-slider"
              min={0} max={180} step={6}
              value={months}
              style={{ '--fill': fillPct } as React.CSSProperties}
              onChange={(e) => setMonths(Number(e.target.value))}
            />
            <div className="slider-labels">
              <span style={{ fontSize: 12, color: '#B0B8C1' }}>0개월</span>
              <span style={{ fontSize: 12, color: '#B0B8C1' }}>15년+</span>
            </div>
          </div>
        </div>

        <div className="hint-box">
          <span style={{ fontSize: 14, color: '#3182F6' }}>💡 이 항목 최대 17점 · 지금 바로 가입해도 1점이에요</span>
        </div>
        <div style={{ height: 80 }} />
      </div>

      <div style={{ ...fixedCTAStyle, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 8 }}>
        <button style={btnStyle(false)} onClick={onBack}>이전</button>
        <button style={btnStyle(true)} onClick={() => onNext(months)}>계산하기</button>
      </div>
    </div>
  );
}
