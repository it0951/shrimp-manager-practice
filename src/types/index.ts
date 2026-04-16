// ============================================================
// 퀴즈 관련 타입
// ============================================================

/** 선택지 (A 또는 B) */
export type AnswerChoice = 'A' | 'B';

/** MBTI 4개 차원 */
export type MbtiDimension = 'EI' | 'SN' | 'TF' | 'JP';

/** 단일 문항 선택지 */
export interface QuizOption {
  value: AnswerChoice;
  text: string;
}

/** 퀴즈 문항 */
export interface Question {
  id: number;
  dimension: MbtiDimension;
  text: string;
  options: [QuizOption, QuizOption]; // [A선택지, B선택지]
}

/** 사용자 답변 */
export interface Answer {
  questionId: number;
  dimension: MbtiDimension;
  choice: AnswerChoice;
}

// ============================================================
// MBTI 결과 관련 타입
// ============================================================

/** MBTI 16가지 타입 문자열 */
export type MbtiCode =
  | 'ISTJ' | 'ISFJ' | 'INFJ' | 'INTJ'
  | 'ISTP' | 'ISFP' | 'INFP' | 'INTP'
  | 'ESTP' | 'ESFP' | 'ENFP' | 'ENTP'
  | 'ESTJ' | 'ESFJ' | 'ENFJ' | 'ENTJ';

/** MBTI 캐릭터 특성 태그 */
export interface MbtiTrait {
  label: string;
  color: 'primary' | 'secondary' | 'neutral';
}

/** 16가지 MBTI 캐릭터 데이터 */
export interface MbtiType {
  code: MbtiCode;
  name: string;         // 캐릭터 이름 (예: "클라이밍 스페셜리스트")
  emoji: string;        // 대표 이모지
  tagline: string;      // 한 줄 설명
  description: string;  // 상세 설명 (2~3문장)
  traits: MbtiTrait[];  // 특성 태그 (3~4개)
  strengths: string[];  // 강점 목록
  weakness: string;     // 약점
  recommendedRide: string; // 추천 라이딩 스타일
}

// ============================================================
// 퀴즈 결과 타입
// ============================================================

/** MBTI 계산 결과 */
export interface QuizResult {
  mbtiCode: MbtiCode;
  scores: {
    E: number; I: number;
    S: number; N: number;
    T: number; F: number;
    J: number; P: number;
  };
}

// ============================================================
// 공유 관련 타입
// ============================================================

/** 공유 옵션 */
export interface ShareOptions {
  url: string;
  title: string;
  description: string;
  imageUrl?: string;
}
