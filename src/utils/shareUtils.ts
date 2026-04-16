import type { RefObject } from 'react';

/** 카카오톡 공유 (SDK v2) */
export const shareKakao = (mbtiCode: string, description: string): void => {
  const kakao = (window as Window & { Kakao?: KakaoSDK }).Kakao;
  if (!kakao) {
    console.warn('Kakao SDK가 로드되지 않았습니다.');
    return;
  }

  const url = `${window.location.origin}/result/${mbtiCode}`;

  kakao.Share.sendDefault({
    objectType: 'feed',
    content: {
      title: `나의 로드 사이클 MBTI는 ${mbtiCode}!`,
      description,
      imageUrl: `${window.location.origin}/og-image.png`,
      link: {
        mobileWebUrl: url,
        webUrl: url,
      },
    },
    buttons: [
      {
        title: '결과 보기',
        link: {
          mobileWebUrl: url,
          webUrl: url,
        },
      },
    ],
  });
};

/** 현재 결과 URL 클립보드 복사 */
export const copyLink = async (): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    return true;
  } catch {
    // clipboard API 미지원 환경 대응
    const textarea = document.createElement('textarea');
    textarea.value = window.location.href;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  }
};

/** html2canvas로 결과 카드 이미지 저장 */
export const saveImage = async (
  ref: RefObject<HTMLDivElement | null>,
  filename = 'cycling-mbti-result.png'
): Promise<void> => {
  if (!ref.current) return;

  try {
    const { default: html2canvas } = await import('html2canvas');
    const canvas = await html2canvas(ref.current, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    console.error('이미지 저장에 실패했습니다:', error);
  }
};

// ── Kakao SDK 타입 (최소 정의) ────────────────────────────────
interface KakaoShareLink {
  mobileWebUrl: string;
  webUrl: string;
}

interface KakaoShareContent {
  title: string;
  description: string;
  imageUrl: string;
  link: KakaoShareLink;
}

interface KakaoShareButton {
  title: string;
  link: KakaoShareLink;
}

interface KakaoShareFeedParams {
  objectType: 'feed';
  content: KakaoShareContent;
  buttons?: KakaoShareButton[];
}

interface KakaoSDK {
  Share: {
    sendDefault: (params: KakaoShareFeedParams) => void;
  };
}
