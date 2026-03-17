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

interface StepDependentsProps {
  initialCount: number;
  onNext: (count: number) => void;
  onBack: () => void;
}

const LABELS = ['0명', '1명', '2명', '3명', '4명', '5명', '6명+'];

export default function StepDependents({ initialCount, onNext, onBack }: StepDependentsProps) {
  const [count, setCount] = useState(initialCount);
  const score = Math.min((count + 1) * 5, 35);

  return (
    <div className="page">
      <div className="step-header">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '66%' }} />
        </div>
        <div className="step-content-header">
          <p style={{ fontSize: 13, color: '#8B95A1', margin: 0 }}>2 / 3</p>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#191F28', margin: '12px 0 6px', letterSpacing: '-0.5px' }}>
            부양가족이 몇 명인가요?
          </h2>
          <p style={{ fontSize: 14, color: '#8B95A1', margin: 0 }}>
            배우자, 직계존속(부모·조부모), 직계비속(자녀) 포함
          </p>
        </div>
      </div>

      <div className="page-body">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 32 }}>
          {LABELS.map((label, i) => (
            <button
              key={i}
              onClick={() => setCount(i)}
              style={{
                padding: '16px 0', borderRadius: 12, border: 'none', cursor: 'pointer',
                fontSize: 15, fontWeight: count === i ? 700 : 500,
                color: count === i ? '#fff' : '#191F28',
                background: count === i ? '#3182F6' : '#F2F4F6',
                transition: 'all 0.15s',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#3182F6', background: '#EEF5FF', padding: '6px 14px', borderRadius: 20 }}>
            {score}점 / 35점
          </span>
        </div>

        <div className="hint-box" style={{ marginTop: 16 }}>
          <span style={{ fontSize: 14, color: '#3182F6' }}>💡 이 항목 최대 35점 · 3가지 중 가장 중요한 항목이에요</span>
        </div>
        <div style={{ height: 80 }} />
      </div>

      <div style={{ ...fixedCTAStyle, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 8 }}>
        <button style={btnStyle(false)} onClick={onBack}>이전</button>
        <button style={btnStyle(true)} onClick={() => onNext(count)}>다음</button>
      </div>
    </div>
  );
}
