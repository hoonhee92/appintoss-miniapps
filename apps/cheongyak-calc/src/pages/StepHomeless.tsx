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

interface StepHomelessProps {
  initialYears: number;
  onNext: (years: number) => void;
}

export default function StepHomeless({ initialYears, onNext }: StepHomelessProps) {
  const [years, setYears] = useState(initialYears);
  const score = Math.min((years + 1) * 2, 32);
  const fillPct = `${(years / 15) * 100}%`;
  const displayValue = years >= 15 ? '15년 이상' : `${years}년`;

  return (
    <div className="page">
      <div className="step-header">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '33%' }} />
        </div>
        <div className="step-content-header">
          <p style={{ fontSize: 13, color: '#8B95A1', margin: 0 }}>1 / 3</p>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#191F28', margin: '12px 0 6px', letterSpacing: '-0.5px' }}>
            무주택 기간이 얼마나 됐나요?
          </h2>
          <p style={{ fontSize: 14, color: '#8B95A1', margin: 0 }}>
            세대원 전원이 주택을 소유한 적 없는 기간이에요
          </p>
        </div>
      </div>

      <div className="page-body">
        <div className="slider-section">
          <div className="slider-value-row">
            <span style={{ fontSize: 28, fontWeight: 800, color: '#191F28' }}>{displayValue}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#3182F6', background: '#EEF5FF', padding: '4px 10px', borderRadius: 20 }}>
              {score}점 / 32점
            </span>
          </div>
          <div style={{ marginTop: 24 }}>
            <input
              type="range"
              className="toss-slider"
              min={0} max={15} step={1}
              value={years}
              style={{ '--fill': fillPct } as React.CSSProperties}
              onChange={(e) => setYears(Number(e.target.value))}
            />
            <div className="slider-labels">
              <span style={{ fontSize: 12, color: '#B0B8C1' }}>0년</span>
              <span style={{ fontSize: 12, color: '#B0B8C1' }}>15년+</span>
            </div>
          </div>
        </div>

        <div className="hint-box">
          <span style={{ fontSize: 14, color: '#3182F6' }}>💡 이 항목 최대 32점 · 15년 이상이면 만점이에요</span>
        </div>
        <div style={{ height: 80 }} />
      </div>

      <div style={fixedCTAStyle}>
        <button style={btnStyle(true)} onClick={() => onNext(years)}>다음</button>
      </div>
    </div>
  );
}
