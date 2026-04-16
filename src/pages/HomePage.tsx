import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/common/Layout';
import Button from '../components/common/Button';

/** 로드 사이클 MBTI 랜딩 페이지 */
const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center justify-center flex-1 gap-8 py-8"
      >
        {/* 히어로 아이콘 */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-8xl"
        >
          🚴
        </motion.div>

        {/* 타이틀 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center space-y-3"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] leading-tight">
            나의 로드 사이클링
            <br />
            <span className="text-[#FF6B35]">MBTI</span>는?
          </h1>
          <p className="text-[#6B7280] text-base sm:text-lg">
            12가지 질문으로 알아보는
            <br />
            나만의 라이딩 스타일
          </p>
        </motion.div>

        {/* 특징 카드 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="w-full grid grid-cols-3 gap-3"
        >
          {[
            { emoji: '📋', label: '12문항' },
            { emoji: '🧬', label: '16가지 유형' },
            { emoji: '🔗', label: '결과 공유' },
          ].map(({ emoji, label }) => (
            <div
              key={label}
              className="bg-[#F8F9FA] rounded-2xl p-4 flex flex-col items-center gap-2"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs sm:text-sm font-medium text-[#1A1A2E]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* CTA 버튼 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="w-full"
        >
          <Button
            fullWidth
            size="lg"
            onClick={() => navigate('/quiz')}
          >
            테스트 시작하기 🚀
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-xs text-[#6B7280]"
        >
          약 2분 소요 · 총 12문항
        </motion.p>
      </motion.div>
    </Layout>
  );
};

export default HomePage;
