import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faClock, faCheckCircle, faExclamationCircle, faTimesCircle } from '@fortawesome/pro-solid-svg-icons';
import { Surface, Border, Text, Object } from '../../styles/semanticColors';
import { ReservationItem } from '../../types/dashboard';

interface ReservationsListProps {
  data: ReservationItem[];
}

const ReservationsList: React.FC<ReservationsListProps> = ({ data }) => {
  const getStatusIcon = (status: ReservationItem['status']) => {
    switch (status) {
      case 'confirmed':
        return faCheckCircle;
      case 'pending':
        return faExclamationCircle;
      case 'cancelled':
        return faTimesCircle;
      default:
        return faCheckCircle;
    }
  };

  const getStatusColor = (status: ReservationItem['status']) => {
    switch (status) {
      case 'confirmed':
        return Object.Success;
      case 'pending':
        return Object.Warning;
      case 'cancelled':
        return Object.Danger;
      default:
        return Object.MediumEmphasis;
    }
  };

  const getStatusLabel = (status: ReservationItem['status']) => {
    switch (status) {
      case 'confirmed':
        return '確定';
      case 'pending':
        return '保留中';
      case 'cancelled':
        return 'キャンセル';
      default:
        return '不明';
    }
  };

  const getSourceColor = (source: string) => {
    const colors: { [key: string]: string } = {
      'ぐるなび': '#FF6B6B',
      '食べログ': '#4ECDC4',
      '直接予約': '#45B7D1',
      'AutoReserve': '#96CEB4',
      'その他': '#FFEAA7',
    };
    return colors[source] || Object.MediumEmphasis;
  };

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
          本日の予約状況
        </h3>
        <p style={{
          margin: 0,
          fontSize: '12px',
          color: Text.MediumEmphasis,
        }}>
          今日の予約一覧（{data.length}件）
        </p>
      </div>

      {/* 予約リスト */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        {data.length === 0 ? (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            color: Text.MediumEmphasis,
            fontSize: '14px',
          }}>
            本日の予約はありません
          </div>
        ) : (
          data.map((reservation) => (
            <div
              key={reservation.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                background: Surface.Secondary,
                borderRadius: '8px',
                border: `1px solid ${Border.LowEmphasis}`,
              }}
            >
              {/* 左側：時間と顧客情報 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  minWidth: '80px',
                }}>
                  <FontAwesomeIcon
                    icon={faClock}
                    style={{
                      color: Object.AccentPrimary,
                      fontSize: '14px',
                    }}
                  />
                  <span style={{
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: Text.HighEmphasis,
                  }}>
                    {reservation.time}
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                }}>
                  <span style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: Text.HighEmphasis,
                  }}>
                    {reservation.customerName}
                  </span>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}>
                    <FontAwesomeIcon
                      icon={faUsers}
                      style={{
                        color: Object.MediumEmphasis,
                        fontSize: '12px',
                      }}
                    />
                    <span style={{
                      fontSize: '12px',
                      color: Text.MediumEmphasis,
                    }}>
                      {reservation.partySize}名
                    </span>
                  </div>
                </div>
              </div>

              {/* 右側：ステータスと予約経路 */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  background: getStatusColor(reservation.status) + '20',
                }}>
                  <FontAwesomeIcon
                    icon={getStatusIcon(reservation.status)}
                    style={{
                      color: getStatusColor(reservation.status),
                      fontSize: '12px',
                    }}
                  />
                  <span style={{
                    fontSize: '12px',
                    fontWeight: '500',
                    color: getStatusColor(reservation.status),
                  }}>
                    {getStatusLabel(reservation.status)}
                  </span>
                </div>

                <div style={{
                  padding: '4px 8px',
                  borderRadius: '12px',
                  background: getSourceColor(reservation.source) + '20',
                  border: `1px solid ${getSourceColor(reservation.source)}40`,
                }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '500',
                    color: getSourceColor(reservation.source),
                  }}>
                    {reservation.source}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReservationsList;