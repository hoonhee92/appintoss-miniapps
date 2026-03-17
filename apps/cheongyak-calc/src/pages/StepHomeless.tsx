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

interface StepHomelessProps {
  initialYears: number;
  onNext: (years: number) => void;
}

export default function StepHomeless({ initialYears, onNext }: StepHomelessProps) {
  const [years, setYears] = useState(initialYears);

  // 0년=2점, 1년=4점, ..., 15년=32점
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
          <Paragraph typography="t7" color="#8B95A1">
            1 / 3
          </Paragraph>
          <div style={{ marginTop: 12 }}>
            <Paragraph typography="t3" fontWeight="bold" color="#191F28">
              무주택 기간이 얼마나 됐나요?
            </Paragraph>
          </div>
          <div style={{ marginTop: 6 }}>
            <Paragraph typography="t6" color="#8B95A1">
              세대원 전원이 주택을 소유한 적 없는 기간이에요
            </Paragraph>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="slider-section">
          <div className="slider-value-row">
            <Paragraph typography="t2" fontWeight="bold" color="#191F28">
              {displayValue}
            </Paragraph>
            <Badge size="medium" variant="weak" color="blue">
              {score}점 / 32점
            </Badge>
          </div>
          <div style={{ marginTop: 24 }}>
            <input
              type="range"
              className="toss-slider"
              min={0}
              max={15}
              step={1}
              value={years}
              style={{ '--fill': fillPct } as React.CSSProperties}
              onChange={(e) => setYears(Number(e.target.value))}
            />
            <div className="slider-labels">
              <Paragraph typography="t7" color="#B0B8C1">
                0년
              </Paragraph>
              <Paragraph typography="t7" color="#B0B8C1">
                15년+
              </Paragraph>
            </div>
          </div>
        </div>

        <div className="hint-box">
          <Paragraph typography="t6" color="#3182F6">
            💡 이 항목 최대 32점 · 15년 이상이면 만점이에요
          </Paragraph>
        </div>

        <div style={{ height: 80 }} />
      </div>

      <div style={fixedCTAStyle}>
        <Button display="block" size="xlarge" color="primary" onClick={() => onNext(years)}>
          다음
        </Button>
      </div>
    </div>
  );
}
