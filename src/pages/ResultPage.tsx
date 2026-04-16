import { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/common/Layout';
import Button from '../components/common/Button';
import ResultCard from '../components/result/ResultCard';
import ShareButtons from '../components/result/ShareButtons';
import { mbtiTypes } from '../data/mbtiTypes';
import type { MbtiCode } from '../types';

/** 결과 페이지 — URL 파라미터에서 MBTI 코드를 받아 결과 표시 */
const ResultPage = () => {
  const { mbtiType } = useParams<{ mbtiType: string }>();
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);

  const result = mbtiTypes[mbtiType as MbtiCode];

  // 유효하지 않은 MBTI 코드 접근 시 홈으로 리다이렉트
  if (!result) {
    return (
      <Layout>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center flex-1 gap-4"
        >
          <p className="text-[#6B7280]">결과를 찾을 수 없습니다.</p>
          <Button onClick={() => navigate('/')}>홈으로 돌아가기</Button>
        </motion.div>
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-5"
      >
        {/* 상단 헤더 */}
        <div className="text-center">
          <p className="text-sm text-[#6B7280]">당신의 로드 사이클 MBTI는</p>
        </div>

        {/* 결과 카드 */}
        <ResultCard ref={cardRef} mbtiType={result} />

        {/* 공유 버튼 */}
        <ShareButtons mbtiType={result} cardRef={cardRef} />

        {/* 다시 테스트 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            fullWidth
            variant="outline"
            onClick={() => navigate('/quiz')}
          >
            다시 테스트하기
          </Button>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default ResultPage;
