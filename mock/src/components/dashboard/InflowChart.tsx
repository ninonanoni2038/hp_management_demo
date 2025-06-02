import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Surface, Border, Text } from '../../styles/semanticColors';
import { CustomerAnalytics } from '../../types/dashboard';

interface InflowChartProps {
  data: CustomerAnalytics['inflowSources'];
}

const InflowChart: React.FC<InflowChartProps> = ({ data }) => {
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    if (percent < 0.05) return null; // 5%未満は表示しない
    
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="12"
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div style={{
      background: Surface.Primary,
      border: `1px solid ${Border.LowEmphasis}`,
      borderRadius: '12px',
      padding: '24px',
      flex: 1,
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
          予約流入経路
        </h3>
        <p style={{
          margin: 0,
          fontSize: '12px',
          color: Text.MediumEmphasis,
        }}>
          本日の予約経路別割合
        </p>
      </div>

      {/* グラフ */}
      <div style={{ height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: Surface.Primary,
                border: `1px solid ${Border.LowEmphasis}`,
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number, name: string) => [
                `${value}件 (${((value / data.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(1)}%)`,
                name
              ]}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
              formatter={(value: string, entry: any) => (
                <span style={{ color: Text.HighEmphasis }}>
                  {value} ({entry.payload.percentage}%)
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 詳細リスト */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginTop: '16px',
      }}>
        {data.map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 12px',
              background: Surface.Secondary,
              borderRadius: '6px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '2px',
                background: item.color,
              }} />
              <span style={{
                fontSize: '12px',
                color: Text.HighEmphasis,
              }}>
                {item.source}
              </span>
            </div>
            <span style={{
              fontSize: '12px',
              fontWeight: 'bold',
              color: Text.HighEmphasis,
            }}>
              {item.value}件
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InflowChart;