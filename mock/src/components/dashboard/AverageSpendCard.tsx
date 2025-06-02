import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReceipt } from '@fortawesome/pro-solid-svg-icons';
import MetricCard from './MetricCard';
import { ComparisonData } from '../../types/dashboard';

interface AverageSpendCardProps {
  data: ComparisonData;
}

const AverageSpendCard: React.FC<AverageSpendCardProps> = ({ data }) => {
  return (
    <MetricCard
      title="今日の客単価"
      value={data.value}
      unit="円"
      data={data}
      icon={<FontAwesomeIcon icon={faReceipt} />}
    />
  );
};

export default AverageSpendCard;