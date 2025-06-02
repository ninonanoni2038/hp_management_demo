import React from 'react';
import { PeriodType } from '../../types/dashboard';
import { Surface, Border, Text, Object } from '../../styles/semanticColors';

interface PeriodTabsProps {
  selectedPeriod: PeriodType;
  onPeriodChange: (period: PeriodType) => void;
}

const PeriodTabs: React.FC<PeriodTabsProps> = ({ selectedPeriod, onPeriodChange }) => {
  const tabs: { key: PeriodType; label: string }[] = [
    { key: 'daily', label: '日' },
    { key: 'weekly', label: '週' },
    { key: 'monthly', label: '月' },
  ];

  return (
    <div style={{
      display: 'flex',
      background: Surface.Primary,
      borderRadius: '8px',
      border: `1px solid ${Border.LowEmphasis}`,
      padding: '4px',
      marginBottom: '24px',
      width: 'fit-content',
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onPeriodChange(tab.key)}
          style={{
            padding: '12px 24px',
            border: 'none',
            borderRadius: '6px',
            background: selectedPeriod === tab.key ? Object.AccentPrimary : 'transparent',
            color: selectedPeriod === tab.key ? Surface.Primary : Text.MediumEmphasis,
            fontSize: '14px',
            fontWeight: selectedPeriod === tab.key ? 'bold' : 'normal',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            minWidth: '60px',
          }}
          onMouseEnter={(e) => {
            if (selectedPeriod !== tab.key) {
              e.currentTarget.style.background = Surface.Secondary;
            }
          }}
          onMouseLeave={(e) => {
            if (selectedPeriod !== tab.key) {
              e.currentTarget.style.background = 'transparent';
            }
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default PeriodTabs;