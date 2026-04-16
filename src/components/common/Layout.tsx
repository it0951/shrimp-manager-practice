interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

/** 모바일 우선 중앙 정렬 레이아웃 래퍼 (max-w-lg) */
const Layout = ({ children, className = '' }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center">
      <div className={`w-full max-w-lg px-4 py-6 flex flex-col flex-1 ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
