import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers } from '@fortawesome/pro-solid-svg-icons';
import { Surface, Border, Text, Object } from '../../styles/semanticColors';
import ComparisonBadge from './ComparisonBadge';
import { ReservationData } from '../../types/dashboard';

interface ReservationCardProps {
  data: ReservationData;
}

const ReservationCard: React.FC<ReservationCardProps> = ({ data }) => {
  return (
    <div style={{
      background: Surface.Primary,
      border: `1px solid ${Border.LowEmphasis}`,
      borderRadius: '12px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      minHeight: '160px',
      flex: 1,
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.02)',
    }}>
      {/* ヘッダー */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '14px',
          fontWeight: '600',
          color: Text.MediumEmphasis,
        }}>
          今日の予約
        </h3>
        <div style={{
          color: Object.AccentPrimary,
          fontSize: '20px',
        }}>
          <FontAwesomeIcon icon={faUsers} />
        </div>
      </div>

      {/* 予約人数と組数 */}
      <div style={{
        display: 'flex',
        gap: '24px',
      }}>
        {/* 予約人数 */}
        <div style={{ flex: 1 }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '4px',
            marginBottom: '8px',
          }}>
            <span style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: Text.HighEmphasis,
              lineHeight: 1,
            }}>
              {data.people.value.toLocaleString()}
            </span>
            <span style={{
              fontSize: '14px',
              color: Text.MediumEmphasis,
              fontWeight: '500',
            }}>
              人
            </span>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}>
            <ComparisonBadge
              trend={data.people.trend}
              changePercentage={data.people.changePercentage}
              comparisonType="previousDay"
            />
          </div>
        </div>

        {/* 予約組数 */}
        <div style={{ flex: 1 }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '4px',
            marginBottom: '8px',
          }}>
            <span style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: Text.HighEmphasis,
              lineHeight: 1,
            }}>
              {data.groups.value.toLocaleString()}
            </span>
            <span style={{
              fontSize: '14px',
              color: Text.MediumEmphasis,
              fontWeight: '500',
            }}>
              組
            </span>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}>
            <ComparisonBadge
              trend={data.groups.trend}
              changePercentage={data.groups.changePercentage}
              comparisonType="previousDay"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationCard;