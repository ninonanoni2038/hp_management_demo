import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYenSign } from '@fortawesome/pro-solid-svg-icons';
import MetricCard from './MetricCard';
import { SalesData } from '../../types/dashboard';

interface SalesCardProps {
  data: SalesData;
}

const SalesCard: React.FC<SalesCardProps> = ({ data }) => {
  return (
    <MetricCard
      title="今日の売上"
      value={data.value}
      unit={data.currency}
      data={data}
      icon={<FontAwesomeIcon icon={faYenSign} />}
    />
  );
};

export default SalesCard;