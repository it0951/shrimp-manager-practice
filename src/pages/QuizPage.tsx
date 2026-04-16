import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/common/Layout';
import Button from '../components/common/Button';
import ProgressBar from '../components/quiz/ProgressBar';
import QuizQuestion from '../components/quiz/QuizQuestion';
import { questions } from '../data/questions';
import { calculateMbti } from '../utils/calculateMbti';
import type { Answer, AnswerChoice } from '../types';

/** 퀴즈 페이지 — 12문항 순차 진행 */
const QuizPage = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<AnswerChoice | null>(null);

  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  const handleSelect = (choice: AnswerChoice) => {
    setSelectedChoice(choice);
  };

  const handleNext = () => {
    if (!selectedChoice) return;

    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      dimension: currentQuestion.dimension,
      choice: selectedChoice,
    };

    const updatedAnswers = [...answers, newAnswer];

    if (isLast) {
      // 마지막 문항 → MBTI 계산 후 결과 페이지 이동
      const result = calculateMbti(updatedAnswers);
      navigate(`/result/${result.mbtiCode}`);
    } else {
      setAnswers(updatedAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedChoice(null);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col gap-6 flex-1">
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#FF6B35]">
              로드 사이클 MBTI
            </span>
            <span className="text-xs text-[#6B7280]">
              Q{currentIndex + 1}
            </span>
          </div>
          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </motion.div>

        {/* 문항 */}
        <div className="flex-1">
          <QuizQuestion
            question={currentQuestion}
            selectedChoice={selectedChoice}
            onSelect={handleSelect}
          />
        </div>

        {/* 다음 버튼 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            fullWidth
            size="lg"
            disabled={!selectedChoice}
            onClick={handleNext}
          >
            {isLast ? '결과 보기 🎉' : '다음 →'}
          </Button>
        </motion.div>
      </div>
    </Layout>
  );
};

export default QuizPage;
