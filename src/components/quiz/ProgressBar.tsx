import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  total: number;
}

/** 퀴즈 진행률 바 */
const ProgressBar = ({ current, total }: ProgressBarProps) => {
  const percent = Math.round((current / total) * 100);

  return (
    <div className="w-full space-y-1">
      <div className="flex justify-between text-xs text-[#6B7280]">
        <span>{current} / {total}</span>
        <span>{percent}%</span>
      </div>
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#FF6B35] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
