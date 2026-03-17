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

  // 6개월미만=1점, 6개월=2점, 매 6개월당 1점, 최대 17점
  const score = Math.min(Math.floor(months / 6) + 1, 17);
  const fillPct = `${(months / 180) * 100}%`;

  return (
    <div className="page">
      <div className="step-header">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '100%' }} />
        </div>
        <div className="step-content-header">
          <Paragraph typography="t7" color="#8B95A1">
            3 / 3
          </Paragraph>
          <div style={{ marginTop: 12 }}>
            <Paragraph typography="t3" fontWeight="bold" color="#191F28">
              청약통장을 얼마나 됐나요?
            </Paragraph>
          </div>
          <div style={{ marginTop: 6 }}>
            <Paragraph typography="t6" color="#8B95A1">
              주택청약종합저축 가입기간 기준이에요
            </Paragraph>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="slider-section">
          <div className="slider-value-row">
            <Paragraph typography="t2" fontWeight="bold" color="#191F28">
              {formatMonths(months)}
            </Paragraph>
            <Badge size="medium" variant="weak" color="blue">
              {score}점 / 17점
            </Badge>
          </div>
          <div style={{ marginTop: 24 }}>
            <input
              type="range"
              className="toss-slider"
              min={0}
              max={180}
              step={6}
              value={months}
              style={{ '--fill': fillPct } as React.CSSProperties}
              onChange={(e) => setMonths(Number(e.target.value))}
            />
            <div className="slider-labels">
              <Paragraph typography="t7" color="#B0B8C1">
                0개월
              </Paragraph>
              <Paragraph typography="t7" color="#B0B8C1">
                15년+
              </Paragraph>
            </div>
          </div>
        </div>

        <div className="hint-box">
          <Paragraph typography="t6" color="#3182F6">
            💡 이 항목 최대 17점 · 지금 바로 가입해도 1점이에요
          </Paragraph>
        </div>

        <div style={{ height: 80 }} />
      </div>

      <div style={{ ...fixedCTAStyle, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 8 }}>
        <Button display="block" size="xlarge" color="light" onClick={onBack}>
          이전
        </Button>
        <Button display="block" size="xlarge" color="primary" onClick={() => onNext(months)}>
          계산하기
        </Button>
      </div>
    </div>
  );
}
