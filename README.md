# 앱인토스 미니앱 모음

토스 앱인토스 플랫폼에 출시하는 미니앱 모노레포입니다.

## 미니앱 목록

| 앱 | 폴더 | 상태 | 설명 |
|---|---|---|---|
| 청약핏 | `apps/cheongyak-calc` | 🚧 개발 중 | 청약 가점 계산기 — 내 점수가 어떤 단지에 맞는지 알려줘요 |
| 세금 계산기 | `apps/tax-calc` | 📋 예정 | 프리랜서/N잡러 3.3% 세금 계산 |
| 월급명세서 해석기 | `apps/salary-calc` | 📋 예정 | 월급명세서 항목별 설명 + 실수령액 |

## 기술 스택

- **Framework**: React + Vite + TypeScript
- **Design System**: @toss/tds-mobile (TDS)
- **Mini App SDK**: @apps-in-toss/web-framework 2.x
- **Build**: `npx ait build` → `.ait` 파일 → 앱인토스 콘솔 업로드

## 개발 방법

```bash
# 앱 디렉토리로 이동
cd apps/cheongyak-calc

# 의존성 설치
npm install --legacy-peer-deps

# 개발 서버 실행
npm run dev

# 앱인토스 빌드 (.ait 파일 생성)
npx ait build
```

## 앱인토스 출시 프로세스

1. `npx ait build`로 `.ait` 파일 생성
2. [앱인토스 콘솔](https://apps-in-toss.toss.im)에서 앱 등록
3. `.ait` 파일 업로드
4. 심사 요청 → 승인 → 출시

## 정책 준수

- 앱인토스 서비스 오픈 정책 준수
- TDS 컴포넌트 필수 사용
- AI 기능 사용 시 사용자 고지 의무
- 외부 링크/앱 설치 유도 금지
