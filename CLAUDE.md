# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

AI 기반 맞춤형 여행 플래너. 사용자가 여행지·일정·취향을 입력하면 OpenRouter(DeepSeek) 또는 OpenAI GPT가 여행지 적합성 리뷰와 일자별 여행 일정을 생성한다. **단일 파일(index.html)로 브라우저에서 바로 실행**된다.

## 아키텍처

```
index.html (단일 파일)
├── <style>        — 인라인 CSS (여행 테마, 반응형)
├── <body>         — 입력 폼 + 결과 표시 영역
└── <script>
    ├── API 키 관리  — .env에서 하드코딩 또는 localStorage
    ├── 입력 검증    — 여행지/날짜/취향 유효성
    ├── 프롬프트 생성 — buildPrompt(destination, startDate, endDate, preferences)
    ├── API 호출     — callOpenRouter() → (실패 시) callOpenAI()
    └── 결과 렌더링  — parseAndRender(responseText)
```

## API 연동

| 우선순위 | 엔드포인트 | 모델 |
|---------|-----------|------|
| 1차 (기본) | `https://openrouter.ai/api/v1/chat/completions` | `deepseek/deepseek-v4-flash:free` |
| 2차 (폴백) | `https://api.openai.com/v1/chat/completions` | `gpt-4o-mini` |

- 인증: `Authorization: Bearer {API_KEY}` 헤더
- API 키는 `.env` 파일 (`OPENROUTER_API_KEY`, `OPENAI_API_KEY`) 에서 읽어 JS 상수로 삽입
- OpenRouter 응답 실패(네트워크 에러, 4xx/5xx) 시 자동으로 OpenAI 폴백

## AI 프롬프트 구조

```
시스템: "당신은 전문 여행 플래너입니다. 한국어로 답변하세요."
사용자:
  여행지: {destination}
  기간: {startDate} ~ {endDate} ({duration}일)
  취향: {preferences 배열}

출력 형식:
  1. [여행지 적합성 리뷰] — 날씨·성수기·특이사항 (3~5문장)
  2. [일자별 일정] — Day 1 ~ Day N, 오전/오후/저녁 구분, 장소명+소요시간
  3. [여행 팁] — 화폐·언어·치안·추천앱 등 (불릿 5개)
```

## 취향 카테고리

`맛집 🍜` · `힐링 🌿` · `액티비티 🏄` · `문화/역사 🏛️` · `쇼핑 🛍️` — 복수 선택 가능, 최소 1개 필수

## 입력 유효성 검사 규칙

- 여행지: 빈 값 불가
- 날짜: 시작일 ≤ 종료일, 둘 다 필수
- 30일 초과 시: 경고 메시지 표시 후 진행 허용
- 취향: 1개 이상 선택 필수

## 주요 PRD

`PRD.md` — 기능 요구사항, 수용 기준, 기술 고려사항 상세 기술
