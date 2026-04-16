import type { Answer, MbtiCode, QuizResult } from '../types';

/**
 * 사용자 답변 배열을 받아 MBTI 코드와 점수를 계산하여 반환
 * A 선택 → 첫 번째 성향(I, S, T, J) +1
 * B 선택 → 두 번째 성향(E, N, F, P) +1
 */
export const calculateMbti = (answers: Answer[]): QuizResult => {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  answers.forEach(({ dimension, choice }) => {
    if (dimension === 'EI') {
      if (choice === 'A') { scores.I++; } else { scores.E++; }
    } else if (dimension === 'SN') {
      if (choice === 'A') { scores.S++; } else { scores.N++; }
    } else if (dimension === 'TF') {
      if (choice === 'A') { scores.T++; } else { scores.F++; }
    } else if (dimension === 'JP') {
      if (choice === 'A') { scores.J++; } else { scores.P++; }
    }
  });

  const mbtiCode: MbtiCode = [
    scores.E >= scores.I ? 'E' : 'I',
    scores.S >= scores.N ? 'S' : 'N',
    scores.T >= scores.F ? 'T' : 'F',
    scores.J >= scores.P ? 'J' : 'P',
  ].join('') as MbtiCode;

  return { mbtiCode, scores };
};
