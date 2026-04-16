# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

로드 사이클링 스타일과 주행 스타일을 16가지 MBTI 타입으로 분석하여 추천하는 웹앱.

## 기술 스택

- **프레임워크**: React 18 + TypeScript (Vite 기반)
- **스타일링**: TailwindCSS v4 (`@tailwindcss/vite` 플러그인 방식)
- **애니메이션**: Framer Motion
- **라우팅**: React Router DOM v6
- **이미지 저장**: html2canvas
- **공유**: 카카오 SDK, Web Clipboard API

## 개발 명령어

```bash
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 미리보기
npm run lint     # ESLint 검사
```

## 아키텍처

### 작업 순서 원칙

새 기능 추가 시 반드시 이 순서를 따를 것:
1. 타입 정의 (`src/types/index.ts`)
2. 데이터 파일 (`src/data/`)
3. 유틸 함수 (`src/utils/`)
4. 공통 컴포넌트 (`src/components/common/`)
5. 페이지별 컴포넌트 (`src/pages/`)
6. 라우터 연결 (`App.tsx`)

### 핵심 파일 역할

| 파일 | 역할 |
|------|------|
| `src/types/index.ts` | 모든 타입/인터페이스 중앙 관리 |
| `src/data/questions.ts` | 12문항 데이터 (Question 타입 배열) |
| `src/data/mbtiTypes.ts` | 16 MBTI 캐릭터 데이터 (MbtiType 타입 객체) |
| `src/utils/calculateMbti.ts` | 답변 배열 → MBTI 문자열 계산 함수 |
| `src/utils/shareUtils.ts` | 카카오/링크복사/html2canvas 공유 함수 |

### MBTI 계산 로직

- 12문항, 4개 차원(E/I, S/N, T/F, J/P) × 3문항씩
- A 선택 → 첫 번째 성향(I, S, T, J) +1점
- B 선택 → 두 번째 성향(E, N, F, P) +1점
- 각 차원에서 높은 점수의 성향 선택

### 공유 기능 구현 방식

1. **카카오톡**: `window.Kakao.Share.sendDefault()` (SDK v2)
2. **링크 복사**: `navigator.clipboard.writeText(url)`
3. **이미지 저장**: `html2canvas(ref.current)` → `<a>` 태그 다운로드

## 코딩 규칙

### TypeScript

- `any` 타입 사용 금지 — 명확한 타입 또는 `unknown` 사용
- 모든 Props는 `interface`로 정의

### 컴포넌트

- 네이밍: PascalCase (예: `QuizQuestion.tsx`)
- 들여쓰기: 2칸
- 함수형 컴포넌트 + `const` 화살표 함수 스타일
- 재사용 컴포넌트는 `src/components/common/`에 위치

### 스타일링

- TailwindCSS 유틸리티 클래스 우선 사용
- 커스텀 색상은 `tailwind.config.ts`에 정의
- 반응형 필수: `sm:` (640px) / `md:` (768px) / `lg:` (1024px)
- 최대 너비 `max-w-lg` (512px) — 모바일 우선 설계

### 컬러 팔레트

| 용도 | 값 |
|------|----|
| 배경 | `#FFFFFF` |
| 주 포인트 | `#FF6B35` (오렌지) |
| 보조 포인트 | `#4ECDC4` (민트) |
| 텍스트 | `#1A1A2E` (다크 네이비) |
| 서브 텍스트 | `#6B7280` (gray-500) |

### 애니메이션 원칙

- 페이지 전환: `AnimatePresence` + slide 방향 트랜지션
- 퀴즈 문항 전환: fade + slide (0.3s)
- 선택지: `whileHover={{ scale: 1.02 }}`, `whileTap={{ scale: 0.98 }}`
- 결과 페이지: stagger 애니메이션으로 요소 순차 등장
