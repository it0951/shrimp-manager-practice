import { motion } from 'framer-motion';
import type { AnswerChoice, QuizOption } from '../../types';

interface AnswerOptionProps {
  option: QuizOption;
  selected: boolean;
  onSelect: (choice: AnswerChoice) => void;
}

/** 퀴즈 선택지 카드 */
const AnswerOption = ({ option, selected, onSelect }: AnswerOptionProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(option.value)}
      className={[
        'w-full text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer',
        selected
          ? 'border-[#FF6B35] bg-[#FFF4F0] text-[#1A1A2E]'
          : 'border-gray-200 bg-white text-[#1A1A2E] hover:border-[#FF6B35]/50',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        {/* 선택지 레이블 */}
        <span
          className={[
            'flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-colors',
            selected
              ? 'bg-[#FF6B35] text-white'
              : 'bg-gray-100 text-[#6B7280]',
          ].join(' ')}
        >
          {option.value}
        </span>
        <span className="text-sm sm:text-base leading-relaxed">
          {option.text}
        </span>
      </div>
    </motion.button>
  );
};

export default AnswerOption;
