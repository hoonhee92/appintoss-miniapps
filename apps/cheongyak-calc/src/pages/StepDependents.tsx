import { useState } from 'react';
import { Paragraph, Badge, Button } from '@toss/tds-mobile';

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

interface StepDependentsProps {
  initialCount: number;
  onNext: (count: number) => void;
  onBack: () => void;
}

const LABELS = ['0명', '1명', '2명', '3명', '4명', '5명', '6명\n이상'];

export default function StepDependents({ initialCount, onNext, onBack }: StepDependentsProps) {
  const [count, setCount] = useState(initialCount);

  // 0명=5점, 1명=10점, ..., 6명이상=35점
  const score = Math.min((count + 1) * 5, 35);

  return (
    <div className="page">
      <div className="step-header">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '66%' }} />
        </div>
        <div className="step-content-header">
          <Paragraph typography="t7" color="#8B95A1">
            2 / 3
          </Paragraph>
          <div style={{ marginTop: 12 }}>
            <Paragraph typography="t3" fontWeight="bold" color="#191F28">
              부양가족이 몇 명인가요?
            </Paragraph>
          </div>
          <div style={{ marginTop: 6 }}>
            <Paragraph typography="t6" color="#8B95A1">
              배우자, 직계존속(부모·조부모), 직계비속(자녀) 포함
            </Paragraph>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="dependents-grid" style={{ marginTop: 32 }}>
          {LABELS.map((label, i) => (
            <Button
              key={i}
              display="block"
              color={count === i ? 'primary' : 'light'}
              variant="fill"
              size="large"
              onClick={() => setCount(i)}
              style={{
                height: 72,
                borderRadius: 12,
                fontSize: 15,
                fontWeight: count === i ? 700 : 500,
                whiteSpace: 'pre-line',
                lineHeight: 1.3,
              }}
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="score-badge-row" style={{ marginTop: 24 }}>
          <Badge size="large" variant="weak" color="blue">
            {score}점 / 35점
          </Badge>
        </div>

        <div className="hint-box" style={{ marginTop: 16 }}>
          <Paragraph typography="t6" color="#3182F6">
            💡 이 항목 최대 35점 · 3가지 중 가장 중요한 항목이에요
          </Paragraph>
        </div>

        <div style={{ height: 80 }} />
      </div>

      <div style={{ ...fixedCTAStyle, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 8 }}>
        <Button display="block" size="xlarge" color="light" onClick={onBack}>
          이전
        </Button>
        <Button display="block" size="xlarge" color="primary" onClick={() => onNext(count)}>
          다음
        </Button>
      </div>
    </div>
  );
}
