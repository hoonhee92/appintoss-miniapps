import type React from 'react';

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

interface IntroProps {
  onStart: () => void;
}

export default function Intro({ onStart }: IntroProps) {
  return (
    <div className="page">
      <div className="page-body" style={{ paddingTop: 48 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🏠</div>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#191F28',
            lineHeight: 1.35,
            marginBottom: 12,
            letterSpacing: '-0.5px',
          }}
        >
          내 청약 가점,<br />얼마나 될까요?
        </h1>
        <p
          style={{
            fontSize: 15,
            color: '#8B95A1',
            lineHeight: 1.6,
            marginBottom: 48,
          }}
        >
          3가지 항목을 입력하면<br />내 청약 경쟁력을 바로 알 수 있어요
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            {
              icon: '🏡',
              label: '무주택 기간',
              desc: '최대 32점',
              note: '세대원 전원이 무주택인 기간',
            },
            {
              icon: '👨‍👩‍👧',
              label: '부양가족 수',
              desc: '최대 35점 · 가장 중요!',
              note: '배우자, 직계존속·비속 포함',
            },
            {
              icon: '💳',
              label: '청약통장 가입기간',
              desc: '최대 17점',
              note: '주택청약종합저축 기준',
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                background: '#F7F8FA',
                borderRadius: 16,
                padding: '16px 20px',
              }}
            >
              <span style={{ fontSize: 32, lineHeight: 1 }}>{item.icon}</span>
              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#191F28',
                    marginBottom: 2,
                  }}
                >
                  {item.label}
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#3182F6',
                      marginLeft: 8,
                    }}
                  >
                    {item.desc}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: '#8B95A1' }}>{item.note}</div>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: 12,
            color: '#B0B8C1',
            marginTop: 20,
            lineHeight: 1.5,
          }}
        >
          * 실제 청약 당첨 여부는 지역·단지별 경쟁률에 따라 다를 수 있어요
        </p>

        {/* spacer for fixed CTA */}
        <div style={{ height: 80 }} />
      </div>

      <div style={fixedCTAStyle}>
        <button
          onClick={onStart}
          style={{
            width: '100%', padding: '17px 0', fontSize: 17, fontWeight: 700,
            color: '#fff', background: '#3182F6', border: 'none', borderRadius: 12,
            cursor: 'pointer',
          }}
        >
          시작하기
        </button>
      </div>
    </div>
  );
}
