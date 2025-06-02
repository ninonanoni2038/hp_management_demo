import React from 'react';
import { Surface, Border, Text, Object } from '../../styles/semanticColors';
import ComparisonBadge from './ComparisonBadge';
import { ComparisonData } from '../../types/dashboard';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  data: ComparisonData;
  icon?: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  unit = '', 
  data, 
  icon 
}) => {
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
          {title}
        </h3>
        {icon && (
          <div style={{
            color: Object.AccentPrimary,
            fontSize: '20px',
          }}>
            {icon}
          </div>
        )}
      </div>

      {/* メイン数値 */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: '4px',
      }}>
        <span style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: Text.HighEmphasis,
          lineHeight: 1,
        }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </span>
        {unit && (
          <span style={{
            fontSize: '16px',
            color: Text.MediumEmphasis,
            fontWeight: '500',
          }}>
            {unit}
          </span>
        )}
      </div>

      {/* 比較バッジ */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}>
        <ComparisonBadge
          trend={data.trend}
          changePercentage={data.changePercentage}
          comparisonType="previousDay"
        />
        <ComparisonBadge
          trend={data.trend}
          changePercentage={data.changePercentage}
          comparisonType="previousWeek"
        />
      </div>
    </div>
  );
};

export default MetricCard;