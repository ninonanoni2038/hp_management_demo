import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Object, Surface, Border, Text, Background } from '../styles/semanticColors';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faCalendarAlt,
  faUtensils,
  faCog,
  faUsers,
  faBell,
  faChartBar,
  faReceipt,
  faList,
  faClipboardList,
  faChevronDown,
  faChevronUp,
  faBars,
  faTimes,
} from '@fortawesome/pro-solid-svg-icons';
import { useResponsive } from '../hooks/useResponsive';

const SIDE_MENU_WIDTH = 220;

// 階層構造のメニュー定義
const menuItems = [
  {
    category: 'ホーム',
    items: [
      { name: 'ホーム', icon: faHome, path: '/' },
    ]
  },
  {
    category: 'レストラン',
    items: [
      { name: '予約', icon: faCalendarAlt, path: '/reservations' },
      { name: '注文', icon: faUtensils, path: '/orders' },
      {
        name: '設定',
        icon: faCog,
        path: '/restaurant-settings',
        hasToggle: true,
        subItems: [
          '商品', 'オプション', 'カテゴリー', 'メニュー', '放題プラン', 'コース',
          'テーブル', 'お店の情報', '営業時間', '担当者', 'アカウント連携',
          'テーブルの連携', 'コースの取得', '連携ステータス'
        ]
      },
    ]
  },
  {
    category: 'テイクアウト',
    items: [
      {
        name: '設定',
        icon: faCog,
        path: '/takeout-settings',
        hasToggle: true,
        subItems: ['商品', 'カテゴリー', 'メニュー']
      },
    ]
  },
  {
    category: '顧客管理',
    items: [
      { name: '顧客', icon: faUsers, path: '/customers' },
      { name: '顧客へ一斉送信', icon: faBell, path: '/bulk-message' },
      {
        name: '設定',
        icon: faCog,
        path: '/customer-settings',
        hasToggle: true,
        subItems: ['お客様属性']
      },
    ]
  },
  {
    category: '分析',
    items: [
      { name: '日報・月報', icon: faChartBar, path: '/daily-monthly-reports' },
      {
        name: '売上分析',
        icon: faChartBar,
        path: '/sales-analysis',
        hasToggle: true,
        subItems: ['レストラン', 'テイクアウト']
      },
      { name: 'スマート決済履歴', icon: faReceipt, path: '/smart-payment-history' },
      { name: 'キャンセル料履歴', icon: faList, path: '/cancellation-history' },
    ]
  },
  {
    category: 'その他',
    items: [
      {
        name: 'その他',
        icon: faClipboardList,
        path: '/others',
        hasToggle: true,
        subItems: ['言語設定', '契約状況']
      },
    ]
  }
];

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, isMobile }) => {
  const primary = Object.AccentPrimary;
  const primaryLight = Surface.AccentPrimaryTint03;
  const location = useLocation();
  
  // トグル状態を管理
  const [toggleStates, setToggleStates] = useState<{[key: string]: boolean}>({});
  
  // トグル状態を切り替える関数
  const toggleItem = (categoryIdx: number, itemIdx: number) => {
    const key = `${categoryIdx}-${itemIdx}`;
    setToggleStates(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // モバイル時のオーバーレイスタイル
  const overlayStyle = isMobile ? {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
    display: isOpen ? 'block' : 'none',
  } : {};

  // サイドメニューのスタイル
  const sideMenuStyle = {
    width: SIDE_MENU_WIDTH,
    height: '100vh',
    background: Surface.Primary,
    borderRight: `1px solid ${Border.LowEmphasis}`,
    display: 'flex',
    flexDirection: 'column' as const,
    position: 'fixed' as const,
    top: 0,
    left: isMobile ? (isOpen ? 0 : -SIDE_MENU_WIDTH) : 0,
    zIndex: isMobile ? 1000 : 100,
    transition: isMobile ? 'left 0.3s ease-in-out' : 'none',
    boxShadow: isMobile && isOpen ? '2px 0 8px rgba(0, 0, 0, 0.15)' : 'none',
  };

  return (
    <>
      {/* モバイル用オーバーレイ */}
      {isMobile && <div style={overlayStyle} onClick={onClose} />}
      
      {/* サイドメニュー */}
      <div style={sideMenuStyle}>
        <div
          style={{
            height: 64,
            background: Surface.Primary,
            color: Text.HighEmphasis,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontWeight: 'bold',
            fontSize: 20,
            letterSpacing: 2,
            borderBottom: `1px solid ${Border.LowEmphasis}`,
            padding: '0 16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: Surface.AccentPrimary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: Surface.Primary,
                fontWeight: 'bold',
                fontSize: 18,
                marginRight: 12,
              }}
            >
              R
            </div>
            <span>Respo</span>
          </div>
          
          {/* モバイル用クローズボタン */}
          {isMobile && (
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: Text.MediumEmphasis,
                cursor: 'pointer',
                padding: '8px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FontAwesomeIcon icon={faTimes} style={{ fontSize: '16px' }} />
            </button>
          )}
        </div>
        
        {/* メニューリスト - 階層構造 */}
        <div style={{ flex: 1, paddingTop: 16, overflowY: 'auto' }}>
          {menuItems.map((category, categoryIdx) => (
            <div key={`category-${categoryIdx}`}>
              {/* カテゴリ見出し */}
              <div
                style={{
                  padding: '8px 16px',
                  color: Text.LowEmphasis,
                  fontSize: '12px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginTop: categoryIdx > 0 ? '16px' : '0',
                  textAlign: 'left',
                }}
              >
                {category.category}
              </div>
              
              {/* サブカテゴリアイテム */}
              <div>
                {category.items.map((item, itemIdx) => {
                  // パスの前方一致でアクティブ状態を判定
                  const isActive = location.pathname === item.path ||
                                  (item.path !== '/' && location.pathname.startsWith(`${item.path}/`));
                  
                  const toggleKey = `${categoryIdx}-${itemIdx}`;
                  const isToggleOpen = toggleStates[toggleKey] || false;
                  
                  return (
                    <div key={`item-${categoryIdx}-${itemIdx}`}>
                      {/* メインアイテム */}
                      {item.hasToggle ? (
                        <div
                          onClick={() => toggleItem(categoryIdx, itemIdx)}
                          style={{
                            padding: '10px 16px 10px 24px',
                            color: isActive ? primary : Text.HighEmphasis,
                            background: isActive ? primaryLight : 'transparent',
                            borderRadius: 6,
                            margin: '4px 8px',
                            fontWeight: isActive ? 'bold' : 'normal',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <FontAwesomeIcon
                              icon={item.icon}
                              style={{
                                marginRight: '12px',
                                width: '16px',
                                color: isActive ? primary : Object.MediumEmphasis
                              }}
                            />
                            {item.name}
                          </div>
                          <FontAwesomeIcon
                            icon={isToggleOpen ? faChevronUp : faChevronDown}
                            style={{
                              width: '12px',
                              color: Object.MediumEmphasis,
                              fontSize: '12px'
                            }}
                          />
                        </div>
                      ) : (
                        <div
                          onClick={() => isMobile && onClose()}
                          style={{
                            padding: '10px 16px 10px 24px',
                            color: item.path === '/' ? primary : Text.HighEmphasis,
                            background: item.path === '/' ? primaryLight : 'transparent',
                            borderRadius: 6,
                            margin: '4px 8px',
                            fontWeight: item.path === '/' ? 'bold' : 'normal',
                            cursor: isMobile ? 'pointer' : 'default',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <FontAwesomeIcon
                            icon={item.icon}
                            style={{
                              marginRight: '12px',
                              width: '16px',
                              color: item.path === '/' ? primary : Object.MediumEmphasis
                            }}
                          />
                          {item.name}
                        </div>
                      )}
                      
                      {/* サブアイテム（トグルが開いている場合のみ表示） */}
                      {item.hasToggle && isToggleOpen && item.subItems && (
                        <div style={{ marginLeft: '16px' }}>
                          {item.subItems.map((subItem, subIdx) => (
                            <div
                              key={`sub-${categoryIdx}-${itemIdx}-${subIdx}`}
                              onClick={() => isMobile && onClose()}
                              style={{
                                padding: '8px 16px 8px 40px',
                                color: Text.MediumEmphasis,
                                fontSize: '13px',
                                cursor: 'pointer',
                                transition: 'background 0.2s',
                                borderRadius: 4,
                                margin: '2px 8px',
                                textAlign: 'left',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = Surface.Secondary;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent';
                              }}
                            >
                              {subItem}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* カテゴリ区切り線 */}
              {categoryIdx < menuItems.length - 1 && (
                <div
                  style={{
                    height: '1px',
                    background: Border.LowEmphasis,
                    margin: '16px 16px',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

interface HeaderProps {
  onMenuToggle: () => void;
  showMenuButton: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, showMenuButton }) => {
  const location = useLocation();
  
  // パスに基づいてタイトルを決定
  const getPageTitle = (pathname: string) => {
    switch (pathname) {
      case '/':
        return 'ホーム';
      case '/reservations':
        return '予約';
      case '/orders':
        return '注文';
      case '/restaurant-settings':
        return 'レストラン設定';
      case '/takeout-settings':
        return 'テイクアウト設定';
      case '/customers':
        return '顧客';
      case '/bulk-message':
        return '顧客へ一斉送信';
      case '/customer-settings':
        return '顧客管理設定';
      case '/daily-monthly-reports':
        return '日報・月報';
      case '/sales-analysis':
        return '売上分析';
      case '/smart-payment-history':
        return 'スマート決済履歴';
      case '/cancellation-history':
        return 'キャンセル料履歴';
      case '/others':
        return 'その他';
      case '/dev/colors':
        return 'カラーパレット';
      default:
        return 'Respo';
    }
  };
  
  const title = getPageTitle(location.pathname);
  
  return (
    <div style={{
      height: 64,
      background: Surface.Primary,
      borderBottom: `1px solid ${Border.LowEmphasis}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: showMenuButton ? 'space-between' : 'center',
      fontWeight: 'bold',
      fontSize: 22,
      color: Object.AccentPrimary,
      position: 'fixed',
      top: 0,
      left: showMenuButton ? 0 : SIDE_MENU_WIDTH,
      right: 0,
      zIndex: 90,
      boxSizing: 'border-box',
      padding: showMenuButton ? '0 16px' : '0',
    }}>
      {/* ハンバーガーメニューボタン */}
      {showMenuButton && (
        <button
          onClick={onMenuToggle}
          style={{
            background: 'none',
            border: 'none',
            color: Object.AccentPrimary,
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '44px',
            minHeight: '44px',
          }}
        >
          <FontAwesomeIcon icon={faBars} style={{ fontSize: '18px' }} />
        </button>
      )}
      
      {/* タイトル */}
      <div style={{ 
        flex: showMenuButton ? 1 : 'none',
        textAlign: 'center',
        marginLeft: showMenuButton ? '-44px' : '0', // ボタン分の調整
      }}>
        {title}
      </div>
      
      {/* 右側のスペーサー（バランス調整用） */}
      {showMenuButton && <div style={{ width: '44px' }} />}
    </div>
  );
};

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const screenSize = useResponsive();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // 960px以下でモバイル表示
  const isMobile = screenSize === 'mobile' || screenSize === 'tablet';
  
  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const handleMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: Background.Default,
    }}>
      <SideMenu 
        isOpen={isMobileMenuOpen} 
        onClose={handleMenuClose} 
        isMobile={isMobile}
      />
      
      <div style={{
        flex: 1,
        marginLeft: isMobile ? 0 : SIDE_MENU_WIDTH,
        background: Background.Default,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: isMobile ? '100%' : `calc(100% - ${SIDE_MENU_WIDTH}px)`,
        position: 'relative',
      }}>
        <Header 
          onMenuToggle={handleMenuToggle} 
          showMenuButton={isMobile}
        />
        
        <main style={{
          marginTop: 64,
          background: Background.Default,
          minHeight: 'calc(100vh - 64px)',
          padding: '16px',
          boxSizing: 'border-box',
          width: '100%',
          overflowX: 'hidden',
          overflowY: 'auto',
        }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;