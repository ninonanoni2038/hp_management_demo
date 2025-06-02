import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown, faMinus } from '@fortawesome/pro-solid-svg-icons';
import { Surface, Border, Text, Object } from '../../styles/semanticColors';
import { PopularItemsData, ComparisonItem } from '../../types/dashboard';
import { useResponsive } from '../../hooks/useResponsive';
import { 
  transformToComparisonData, 
  getTrendIcon, 
  getTrendColor, 
  calculateChangePercentage,
  getRankEmoji,
  getTrendDescription 
} from '../../utils/popularItemsUtils';

interface PopularItemsSectionProps {
  data: PopularItemsData;
}

const PopularItemsSection: React.FC<PopularItemsSectionProps> = ({ data }) => {
  const screenSize = useResponsive();
  const comparisonData = transformToComparisonData(data);

  // デスクトップ・タブレット用のテーブル表示
  const renderTable = () => (
    <div style={{
      overflowX: screenSize === 'tablet' ? 'auto' : 'visible',
      borderRadius: '8px',
      border: `1px solid ${Border.LowEmphasis}`,
    }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        minWidth: screenSize === 'tablet' ? '600px' : 'auto',
      }}>
        {/* テーブルヘッダー */}
        <thead>
          <tr style={{
            background: Surface.Secondary,
            borderBottom: `1px solid ${Border.LowEmphasis}`,
          }}>
            <th style={{
              padding: '12px 16px',
              textAlign: 'left',
              fontSize: '12px',
              fontWeight: '600',
              color: Text.MediumEmphasis,
              width: '60px',
            }}>
              順位
            </th>
            <th style={{
              padding: '12px 16px',
              textAlign: 'left',
              fontSize: '12px',
              fontWeight: '600',
              color: Text.MediumEmphasis,
              minWidth: '140px',
            }}>
              商品名
            </th>
            <th style={{
              padding: '12px 16px',
              textAlign: 'right',
              fontSize: '12px',
              fontWeight: '600',
              color: Text.MediumEmphasis,
              width: '120px',
            }}>
              本日
            </th>
            <th style={{
              padding: '12px 16px',
              textAlign: 'right',
              fontSize: '12px',
              fontWeight: '600',
              color: Text.MediumEmphasis,
              width: '80px',
            }}>
              前日
            </th>
            <th style={{
              padding: '12px 16px',
              textAlign: 'right',
              fontSize: '12px',
              fontWeight: '600',
              color: Text.MediumEmphasis,
              width: '100px',
            }}>
              先週同曜日
            </th>
          </tr>
        </thead>
        
        {/* テーブルボディ */}
        <tbody>
          {comparisonData.items.map((item) => (
            <tr key={item.rank} style={{
              borderBottom: `1px solid ${Border.LowEmphasis}`,
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = Surface.Secondary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}>
              {/* 順位 */}
              <td style={{ padding: '16px' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: Object.AccentPrimary,
                  color: Surface.Primary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}>
                  {item.rank}
                </div>
              </td>
              
              {/* 商品名 */}
              <td style={{ padding: '16px' }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: Text.HighEmphasis,
                }}>
                  {item.name}
                </span>
              </td>
              
              {/* 本日（強調表示 + トレンドアイコン） */}
              <td style={{ padding: '16px', textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                  <div style={{
                    padding: '4px 8px',
                    borderRadius: '6px',
                    background: '#F0F9FF',
                    border: `1px solid ${Object.AccentPrimary}`,
                  }}>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: Object.AccentPrimary,
                    }}>
                      {item.today}個
                    </span>
                  </div>
                  
                  {/* トレンドアイコン */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {/* 前日比 */}
                    {item.dayOverDayChange !== 0 && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                        fontSize: '10px',
                        color: getTrendColor(item.dayOverDayChange),
                      }}>
                        <span>{getTrendIcon(item.dayOverDayChange)}</span>
                        <span>{Math.abs(item.dayOverDayChange)}</span>
                      </div>
                    )}
                    
                    {/* 週比 */}
                    {item.weekOverWeekChange !== 0 && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px',
                        fontSize: '10px',
                        color: getTrendColor(item.weekOverWeekChange),
                      }}>
                        <span>{getTrendIcon(item.weekOverWeekChange)}</span>
                        <span>{Math.abs(item.weekOverWeekChange)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </td>
              
              {/* 前日 */}
              <td style={{ padding: '16px', textAlign: 'right' }}>
                <span style={{
                  fontSize: '14px',
                  color: Text.HighEmphasis,
                }}>
                  {item.yesterday}個
                </span>
              </td>
              
              {/* 先週同曜日 */}
              <td style={{ padding: '16px', textAlign: 'right' }}>
                <span style={{
                  fontSize: '14px',
                  color: Text.HighEmphasis,
                }}>
                  {item.lastWeek}個
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // モバイル用のカード表示
  const renderMobileCards = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {comparisonData.items.map((item) => (
        <div key={item.rank} style={{
          background: Surface.Primary,
          border: `1px solid ${Border.LowEmphasis}`,
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)',
        }}>
          {/* カードヘッダー */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '12px',
          }}>
            <span style={{ fontSize: '20px' }}>
              {getRankEmoji(item.rank)}
            </span>
            <div>
              <div style={{
                fontSize: '16px',
                fontWeight: '600',
                color: Text.HighEmphasis,
              }}>
                {item.rank}位 {item.name}
              </div>
            </div>
          </div>
          
          {/* 3カラムグリッド */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '12px',
            marginBottom: '12px',
          }}>
            {/* 本日 */}
            <div style={{
              textAlign: 'center',
              padding: '12px 8px',
              background: '#F0F9FF',
              borderRadius: '8px',
              border: `1px solid ${Object.AccentPrimary}`,
            }}>
              <div style={{
                fontSize: '12px',
                color: Text.MediumEmphasis,
                marginBottom: '4px',
              }}>
                本日
              </div>
              <div style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: Object.AccentPrimary,
              }}>
                {item.today}個
              </div>
              {(item.dayOverDayChange !== 0 || item.weekOverWeekChange !== 0) && (
                <div style={{
                  fontSize: '10px',
                  marginTop: '4px',
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '4px',
                }}>
                  {item.dayOverDayChange !== 0 && (
                    <span style={{ color: getTrendColor(item.dayOverDayChange) }}>
                      {getTrendIcon(item.dayOverDayChange)}{Math.abs(item.dayOverDayChange)}
                    </span>
                  )}
                  {item.weekOverWeekChange !== 0 && (
                    <span style={{ color: getTrendColor(item.weekOverWeekChange) }}>
                      {getTrendIcon(item.weekOverWeekChange)}{Math.abs(item.weekOverWeekChange)}
                    </span>
                  )}
                </div>
              )}
            </div>
            
            {/* 前日 */}
            <div style={{
              textAlign: 'center',
              padding: '12px 8px',
              background: Surface.Secondary,
              borderRadius: '8px',
            }}>
              <div style={{
                fontSize: '12px',
                color: Text.MediumEmphasis,
                marginBottom: '4px',
              }}>
                前日
              </div>
              <div style={{
                fontSize: '16px',
                fontWeight: '500',
                color: Text.HighEmphasis,
              }}>
                {item.yesterday}個
              </div>
            </div>
            
            {/* 先週同曜日 */}
            <div style={{
              textAlign: 'center',
              padding: '12px 8px',
              background: Surface.Secondary,
              borderRadius: '8px',
            }}>
              <div style={{
                fontSize: '12px',
                color: Text.MediumEmphasis,
                marginBottom: '4px',
              }}>
                先週同曜日
              </div>
              <div style={{
                fontSize: '16px',
                fontWeight: '500',
                color: Text.HighEmphasis,
              }}>
                {item.lastWeek}個
              </div>
            </div>
          </div>
          
          {/* トレンドサマリー */}
          <div style={{
            padding: '8px 12px',
            background: Surface.Secondary,
            borderRadius: '6px',
            fontSize: '12px',
            color: Text.MediumEmphasis,
            textAlign: 'center',
          }}>
            {getTrendDescription(item.dayOverDayChange, item.weekOverWeekChange)}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{
      background: Surface.Primary,
      border: `1px solid ${Border.LowEmphasis}`,
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)',
    }}>
      {/* ヘッダー */}
      <div style={{
        marginBottom: '20px',
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '16px',
          fontWeight: '600',
          color: Text.HighEmphasis,
          marginBottom: '4px',
        }}>
          売れ筋商品 Top5
        </h3>
        <p style={{
          margin: 0,
          fontSize: '12px',
          color: Text.MediumEmphasis,
        }}>
          期間比較
        </p>
      </div>

      {/* コンテンツ */}
      {screenSize === 'mobile' ? renderMobileCards() : renderTable()}
    </div>
  );
};

export default PopularItemsSection;