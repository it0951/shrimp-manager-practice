import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import type { MbtiType } from '../../types';

interface ResultCardProps {
  mbtiType: MbtiType;
}

const traitColorMap = {
  primary: 'bg-[#FFF4F0] text-[#FF6B35]',
  secondary: 'bg-[#F0FFFE] text-[#3ABDB4]',
  neutral: 'bg-gray-100 text-[#6B7280]',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

/** 결과 카드 (html2canvas 저장용 ref 연결) */
const ResultCard = forwardRef<HTMLDivElement, ResultCardProps>(
  ({ mbtiType }, ref) => {
    return (
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-5"
      >
        {/* 이모지 + MBTI 코드 */}
        <motion.div variants={itemVariants} className="text-center space-y-2">
          <div className="text-6xl">{mbtiType.emoji}</div>
          <div className="inline-block bg-[#FF6B35] text-white text-xl font-bold px-4 py-1 rounded-full">
            {mbtiType.code}
          </div>
        </motion.div>

        {/* 캐릭터 이름 + 태그라인 */}
        <motion.div variants={itemVariants} className="text-center space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">
            {mbtiType.name}
          </h2>
          <p className="text-sm text-[#FF6B35] font-medium italic">
            "{mbtiType.tagline}"
          </p>
        </motion.div>

        {/* 특성 태그 */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-2 justify-center">
          {mbtiType.traits.map((trait) => (
            <span
              key={trait.label}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${traitColorMap[trait.color]}`}
            >
              {trait.label}
            </span>
          ))}
        </motion.div>

        {/* 상세 설명 */}
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base text-[#6B7280] leading-relaxed text-center"
        >
          {mbtiType.description}
        </motion.p>

        {/* 강점 */}
        <motion.div variants={itemVariants} className="bg-[#F8F9FA] rounded-xl p-4 space-y-2">
          <h3 className="text-sm font-bold text-[#1A1A2E]">💪 나의 강점</h3>
          <ul className="space-y-1">
            {mbtiType.strengths.map((s) => (
              <li key={s} className="text-sm text-[#6B7280] flex items-center gap-2">
                <span className="text-[#4ECDC4]">•</span> {s}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* 추천 라이딩 */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 bg-[#F0FFFE] rounded-xl p-4"
        >
          <span className="text-2xl">🚴</span>
          <div>
            <p className="text-xs text-[#6B7280]">추천 라이딩</p>
            <p className="text-sm font-semibold text-[#1A1A2E]">
              {mbtiType.recommendedRide}
            </p>
          </div>
        </motion.div>
      </motion.div>
    );
  }
);

ResultCard.displayName = 'ResultCard';
export default ResultCard;
