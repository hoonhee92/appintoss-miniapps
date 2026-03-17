import { useState, useEffect, useRef } from 'react';
import { Paragraph, Badge, List, ListRow, Button } from '@toss/tds-mobile';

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
import { type ScoreResult, type ScoreLevel } from '../utils/score';

interface ResultProps {
  result: ScoreResult;
  onReset: () => void;
}

type BadgeColor = 'blue' | 'teal' | 'green' | 'red' | 'yellow' | 'elephant';

function getLevelBadgeColor(level: ScoreLevel): BadgeColor {
  if (level === 'excellent') return 'green';
  if (level === 'good') return 'blue';
  if (level === 'average') return 'yellow';
  return 'elephant';
}

function getScoreColor(level: ScoreLevel): string {
  if (level === 'excellent') return '#05C072';
  if (level === 'good') return '#3182F6';
  if (level === 'average') return '#F4A423';
  return '#8B95A1';
}

export default function Result({ result, onReset }: ResultProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1500;
    const target = result.total;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(target * eased));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [result.total]);

  const badgeColor = getLevelBadgeColor(result.level);
  const scoreColor = getScoreColor(result.level);

  return (
    <div className="page">
      <div className="page-body result-page">
        {/* 상단 점수 영역 */}
        <div className="result-score-area">
          <Paragraph typography="t6" color="#8B95A1">
            내 청약 가점
          </Paragraph>
          <div className="result-total-row">
            <span
              className="result-score-number"
              style={{ color: scoreColor }}
            >
              {displayScore}
            </span>
            <span className="result-score-unit">점</span>
            <Badge size="large" variant="fill" color={badgeColor}>
              {result.levelLabel}
            </Badge>
          </div>
          <Paragraph typography="t6" color="#B0B8C1">
            84점 만점
          </Paragraph>
          <div className="result-progress-track">
            <div
              className="result-progress-fill"
              style={{
                width: `${(result.total / 84) * 100}%`,
                background: scoreColor,
              }}
            />
          </div>
          <Paragraph typography="t5" color="#4E5968">
            {result.levelDesc}
          </Paragraph>
        </div>

        {/* 항목별 점수 */}
        <div style={{ marginTop: 32 }}>
          <div style={{ padding: '0 4px 12px' }}>
            <Paragraph typography="t5" fontWeight="bold" color="#191F28">
              항목별 점수
            </Paragraph>
          </div>
          <List>
            <ListRow
              border="indented"
              contents={
                <div>
                  <Paragraph typography="t5" fontWeight="medium" color="#191F28">
                    무주택 기간
                  </Paragraph>
                  <Paragraph typography="t6" color="#8B95A1">
                    {result.homelessYears >= 15 ? '15년 이상' : `${result.homelessYears}년`}
                  </Paragraph>
                </div>
              }
              right={
                <div style={{ textAlign: 'right' }}>
                  <Paragraph typography="t4" fontWeight="bold" color="#3182F6">
                    {result.homeless}점
                  </Paragraph>
                  <Paragraph typography="t7" color="#B0B8C1">
                    / 32점
                  </Paragraph>
                </div>
              }
            />
            <ListRow
              border="indented"
              contents={
                <div>
                  <Paragraph typography="t5" fontWeight="medium" color="#191F28">
                    부양가족 수
                  </Paragraph>
                  <Paragraph typography="t6" color="#8B95A1">
                    {result.dependentsCount >= 6 ? '6명 이상' : `${result.dependentsCount}명`}
                  </Paragraph>
                </div>
              }
              right={
                <div style={{ textAlign: 'right' }}>
                  <Paragraph typography="t4" fontWeight="bold" color="#3182F6">
                    {result.dependents}점
                  </Paragraph>
                  <Paragraph typography="t7" color="#B0B8C1">
                    / 35점
                  </Paragraph>
                </div>
              }
            />
            <ListRow
              border="none"
              contents={
                <div>
                  <Paragraph typography="t5" fontWeight="medium" color="#191F28">
                    청약통장 가입기간
                  </Paragraph>
                  <Paragraph typography="t6" color="#8B95A1">
                    {result.subscriptionMonths >= 96 ? '8년 이상' : `${result.subscriptionMonths}개월`}
                  </Paragraph>
                </div>
              }
              right={
                <div style={{ textAlign: 'right' }}>
                  <Paragraph typography="t4" fontWeight="bold" color="#3182F6">
                    {result.subscription}점
                  </Paragraph>
                  <Paragraph typography="t7" color="#B0B8C1">
                    / 17점
                  </Paragraph>
                </div>
              }
            />
          </List>
        </div>

        {/* 가점 올리는 TIP */}
        <div className="score-guide">
          <Paragraph typography="t5" fontWeight="bold" color="#191F28">
            가점 올리는 TIP
          </Paragraph>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              {
                icon: '👨‍👩‍👧',
                text: '부양가족이 가장 중요해요',
                sub: '최대 35점 · 등록된 세대원 수로 결정돼요',
              },
              {
                icon: '🏡',
                text: '무주택 기간은 시간이 해결해줘요',
                sub: '최대 32점 · 매년 2점씩 자동으로 쌓여요',
              },
              {
                icon: '💳',
                text: '청약통장은 지금 당장 만들어요',
                sub: '최대 17점 · 가입만 해도 1점, 오래 유지할수록 유리해요',
              },
            ].map((tip) => (
              <div
                key={tip.text}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
              >
                <span style={{ fontSize: 20, lineHeight: 1.4 }}>{tip.icon}</span>
                <div>
                  <Paragraph typography="t6" fontWeight="semibold" color="#191F28">
                    {tip.text}
                  </Paragraph>
                  <Paragraph typography="t7" color="#8B95A1">
                    {tip.sub}
                  </Paragraph>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 80 }} />
      </div>

      <div style={fixedCTAStyle}>
        <Button display="block" size="xlarge" color="light" onClick={onReset}>
          다시 계산하기
        </Button>
      </div>
    </div>
  );
}
