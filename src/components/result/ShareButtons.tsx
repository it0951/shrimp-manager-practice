import { useState } from 'react';
import { motion } from 'framer-motion';
import type { RefObject } from 'react';
import { shareKakao, copyLink, saveImage } from '../../utils/shareUtils';
import type { MbtiType } from '../../types';

interface ShareButtonsProps {
  mbtiType: MbtiType;
  cardRef: RefObject<HTMLDivElement | null>;
}

/** 결과 공유 버튼 3종 (카카오, 링크복사, 이미지저장) */
const ShareButtons = ({ mbtiType, cardRef }: ShareButtonsProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const success = await copyLink();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const buttons = [
    {
      label: '카카오톡 공유',
      emoji: '💬',
      color: 'bg-[#FEE500] text-[#3C1E1E] hover:bg-[#F0D800]',
      onClick: () => shareKakao(mbtiType.code, mbtiType.tagline),
    },
    {
      label: copied ? '복사됨! ✓' : '링크 복사',
      emoji: copied ? '✓' : '🔗',
      color: copied
        ? 'bg-[#4ECDC4] text-white'
        : 'bg-white text-[#1A1A2E] border-2 border-gray-200 hover:border-[#4ECDC4]',
      onClick: handleCopyLink,
    },
    {
      label: '이미지 저장',
      emoji: '📸',
      color: 'bg-white text-[#1A1A2E] border-2 border-gray-200 hover:border-[#FF6B35]',
      onClick: () => saveImage(cardRef),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      className="space-y-3"
    >
      <p className="text-center text-sm text-[#6B7280] font-medium">결과 공유하기</p>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {buttons.map(({ label, color, onClick }) => (
          <motion.button
            key={label}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onClick}
            className={`rounded-xl py-3 px-2 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${color}`}
          >
            {label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default ShareButtons;
