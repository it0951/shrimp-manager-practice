import type { Question } from '../types';

/**
 * 로드 사이클 MBTI 12문항
 * 순서: E/I → S/N → T/F → J/P (각 3문항씩)
 * A 선택 → 첫 번째 성향(I, S, T, J) +1
 * B 선택 → 두 번째 성향(E, N, F, P) +1
 */
export const questions: Question[] = [
  // ── E / I 차원 (문항 1~3) ──────────────────────────────────
  {
    id: 1,
    dimension: 'EI',
    text: '라이딩 후 가장 회복이 잘 되는 방법은?',
    options: [
      { value: 'A', text: '혼자 조용히 스트레칭하며 생각 정리하기' },
      { value: 'B', text: '동료들과 카페에서 라이딩 이야기 나누기' },
    ],
  },
  {
    id: 2,
    dimension: 'EI',
    text: '새로운 라이딩 코스를 찾을 때 주로 어떻게 하나요?',
    options: [
      { value: 'A', text: '지도와 스트라바를 혼자 분석해서 루트 계획' },
      { value: 'B', text: '사이클링 커뮤니티에 추천을 물어보거나 그룹 라이드 참여' },
    ],
  },
  {
    id: 3,
    dimension: 'EI',
    text: '그룹 라이드 중 가장 편안함을 느끼는 순간은?',
    options: [
      { value: 'A', text: '페이스를 조절하며 자신만의 리듬으로 달릴 때' },
      { value: 'B', text: '팀원과 대화하고 에너지를 주고받으며 달릴 때' },
    ],
  },

  // ── S / N 차원 (문항 4~6) ──────────────────────────────────
  {
    id: 4,
    dimension: 'SN',
    text: '라이딩 데이터를 보는 방식은?',
    options: [
      { value: 'A', text: '파워, 케이던스, 심박수 등 구체적 수치를 꼼꼼히 확인' },
      { value: 'B', text: '전체적인 흐름과 느낌을 중심으로 큰 그림 파악' },
    ],
  },
  {
    id: 5,
    dimension: 'SN',
    text: '새 바이크 피팅을 받을 때 더 신경 쓰이는 것은?',
    options: [
      { value: 'A', text: '클리트 위치, 새들 높이 등 정확한 mm 단위 수치' },
      { value: 'B', text: '전체적인 승차 포지션의 편안함과 효율성 느낌' },
    ],
  },
  {
    id: 6,
    dimension: 'SN',
    text: '라이딩 목표를 세울 때 어떤 방식이 더 맞나요?',
    options: [
      { value: 'A', text: '이번 시즌 FTP 20W 향상 같은 명확한 수치 목표' },
      { value: 'B', text: '더 자유롭고 즐거운 라이더가 되는 것 같은 방향성' },
    ],
  },

  // ── T / F 차원 (문항 7~9) ──────────────────────────────────
  {
    id: 7,
    dimension: 'TF',
    text: '팀 라이드에서 페이스가 너무 빠를 때 어떻게 하나요?',
    options: [
      { value: 'A', text: '객관적으로 판단해 드롭되더라도 내 페이스 유지' },
      { value: 'B', text: '팀과 함께 가기 위해 무리해서라도 페이스 맞춤' },
    ],
  },
  {
    id: 8,
    dimension: 'TF',
    text: '라이딩 후 장비 문제를 발견했을 때 반응은?',
    options: [
      { value: 'A', text: '원인을 분석하고 최적의 해결책을 논리적으로 찾기' },
      { value: 'B', text: '함께 탄 동료에게 먼저 공유하고 도움 요청' },
    ],
  },
  {
    id: 9,
    dimension: 'TF',
    text: '오르막에서 힘들어하는 동료를 보면?',
    options: [
      { value: 'A', text: '효율적인 기어비와 케이던스 조언 제공' },
      { value: 'B', text: '옆에서 응원하며 끝까지 함께 페이스 맞춤' },
    ],
  },

  // ── J / P 차원 (문항 10~12) ────────────────────────────────
  {
    id: 10,
    dimension: 'JP',
    text: '주말 라이딩 계획은 주로 어떻게 짜나요?',
    options: [
      { value: 'A', text: '출발 시간, 루트, 보급 포인트까지 미리 철저히 계획' },
      { value: 'B', text: '그날 날씨와 컨디션 보고 즉흥적으로 결정' },
    ],
  },
  {
    id: 11,
    dimension: 'JP',
    text: '라이딩 중 예상치 못한 상황(도로 공사, 우회)이 생기면?',
    options: [
      { value: 'A', text: '당황스럽지만 빠르게 대안 루트를 분석해 재계획' },
      { value: 'B', text: '오히려 새로운 길을 발견하는 기회로 즐겁게 탐험' },
    ],
  },
  {
    id: 12,
    dimension: 'JP',
    text: '훈련 계획에 대한 태도는?',
    options: [
      { value: 'A', text: '주간 훈련 스케줄을 미리 세우고 그대로 실행' },
      { value: 'B', text: '그날 몸 상태와 기분에 따라 유연하게 조절' },
    ],
  },
];
