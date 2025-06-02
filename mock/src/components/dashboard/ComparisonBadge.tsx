import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown, faMinus } from '@fortawesome/pro-solid-svg-icons';
import { Object, Surface } from '../../styles/semanticColors';

interface ComparisonBadgeProps {
  trend: 'up' | 'down' | 'neutral';
  changePercentage: number;
  comparisonType: 'previousDay' | 'previousWeek';
}

const ComparisonBadge: React.FC<ComparisonBadgeProps> = ({ 
  trend, 
  changePercentage, 
  comparisonType 
}) => {
  const getIcon = () => {
    switch (trend) {
      case 'up':
        return faArrowUp;
      case 'down':
        return faArrowDown;
      default:
        return faMinus;
    }
  };

  const getColor = () => {
    switch (trend) {
      case 'up':
        return Object.Success;
      case 'down':
        return Object.Danger;
      default:
        return Object.MediumEmphasis;
    }
  };

  const getBackgroundColor = () => {
    switch (trend) {
      case 'up':
        return '#E8F5E8';
      case 'down':
        return '#FFF2F2';
      default:
        return Surface.Secondary;
    }
  };

  const getLabel = () => {
    return comparisonType === 'previousDay' ? '前日比' : '先週同曜日比';
  };

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      padding: '4px 8px',
      borderRadius: '12px',
      background: getBackgroundColor(),
      fontSize: '12px',
      fontWeight: '500',
    }}>
      <FontAwesomeIcon
        icon={getIcon()}
        style={{
          color: getColor(),
          fontSize: '10px',
        }}
      />
      <span style={{ color: getColor() }}>
        {Math.abs(changePercentage).toFixed(1)}%
      </span>
      <span style={{ 
        color: Object.MediumEmphasis,
        fontSize: '11px',
        marginLeft: '2px',
      }}>
        {getLabel()}
      </span>
    </div>
  );
};

export default ComparisonBadge;