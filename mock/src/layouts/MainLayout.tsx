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
} from '@fortawesome/pro-solid-svg-icons';

  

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

const SideMenu: React.FC = () => {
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
  return (
    <div
      style={{
        width: SIDE_MENU_WIDTH,
        height: '100vh',
        background: Surface.Primary,
        borderRight: `1px solid ${Border.LowEmphasis}`,
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          height: 64,
          background: Surface.Primary,
          color: Text.HighEmphasis,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          fontWeight: 'bold',
          fontSize: 20,
          letterSpacing: 2,
          borderBottom: `1px solid ${Border.LowEmphasis}`,
          padding: '0 16px',
        }}
      >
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
                        style={{
                          padding: '10px 16px 10px 24px',
                          color: item.path === '/' ? primary : Text.HighEmphasis,
                          background: item.path === '/' ? primaryLight : 'transparent',
                          borderRadius: 6,
                          margin: '4px 8px',
                          fontWeight: item.path === '/' ? 'bold' : 'normal',
                          cursor: 'default',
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
  );
};

const Header: React.FC = () => {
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
      justifyContent: 'center', // 中央揃えに変更
      fontWeight: 'bold',
      fontSize: 22,
      color: Object.AccentPrimary, // 色を AccentPrimary に変更
      position: 'fixed',
      top: 0,
      left: SIDE_MENU_WIDTH,
      right: 0,
      zIndex: 90,
      boxSizing: 'border-box',
    }}>
      {title}
    </div>
  );
};

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{
    display: 'flex',
    minHeight: '100vh',
    background: Background.Default,
  }}>
    <SideMenu />
    <div style={{
      flex: 1,
      marginLeft: SIDE_MENU_WIDTH,
      background: Background.Default,
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      width: `calc(100% - ${SIDE_MENU_WIDTH}px)`,
      position: 'relative',
    }}>
      <Header />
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

export default MainLayout; 