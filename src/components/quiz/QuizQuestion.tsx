import { AnimatePresence, motion } from 'framer-motion';
import type { AnswerChoice, Question } from '../../types';
import AnswerOption from './AnswerOption';

interface QuizQuestionProps {
  question: Question;
  selectedChoice: AnswerChoice | null;
  onSelect: (choice: AnswerChoice) => void;
}

/** 퀴즈 문항 + 선택지 (전환 애니메이션 포함) */
const QuizQuestion = ({ question, selectedChoice, onSelect }: QuizQuestionProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="space-y-4"
      >
        {/* 문항 텍스트 */}
        <div className="bg-[#F8F9FA] rounded-2xl p-5 sm:p-6">
          <p className="text-base sm:text-lg font-semibold text-[#1A1A2E] leading-relaxed text-center">
            {question.text}
          </p>
        </div>

        {/* 선택지 */}
        <div className="space-y-3">
          {question.options.map((option) => (
            <AnswerOption
              key={option.value}
              option={option}
              selected={selectedChoice === option.value}
              onSelect={onSelect}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuizQuestion;
