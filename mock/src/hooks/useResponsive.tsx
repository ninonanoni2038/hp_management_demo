import { useState, useEffect } from 'react';

export type ScreenSize = 'mobile' | 'tablet' | 'desktop' | 'large';

const breakpoints = {
  mobile: 449,      // 0-449px
  tablet: 959,      // 450-959px
  desktop: 1199,    // 960-1199px
  large: 1200       // 1200px+
};

export const useResponsive = (): ScreenSize => {
  const [screenSize, setScreenSize] = useState<ScreenSize>('large');
  
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width <= breakpoints.mobile) {
        setScreenSize('mobile');
      } else if (width <= breakpoints.tablet) {
        setScreenSize('tablet');
      } else if (width <= breakpoints.desktop) {
        setScreenSize('desktop');
      } else {
        setScreenSize('large');
      }
    };
    
    // 初期サイズを設定
    handleResize();
    
    // リサイズイベントリスナーを追加
    window.addEventListener('resize', handleResize);
    
    // クリーンアップ
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return screenSize;
};

// 各画面サイズでの判定用ヘルパー関数
export const useIsMobile = (): boolean => {
  const screenSize = useResponsive();
  return screenSize === 'mobile';
};

export const useIsTablet = (): boolean => {
  const screenSize = useResponsive();
  return screenSize === 'tablet';
};

export const useIsDesktop = (): boolean => {
  const screenSize = useResponsive();
  return screenSize === 'desktop' || screenSize === 'large';
};