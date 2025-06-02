import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Surface, Border, Text, Object } from '../../styles/semanticColors';
import { OccupancyData } from '../../types/dashboard';
import { calculateOccupancyDomain, calculateOptimalTickCount } from '../../utils/chartUtils';

interface OccupancyChartProps {
  data: OccupancyData[];
}

const OccupancyChart: React.FC<OccupancyChartProps> = ({ data }) => {
  // 動的な上下限を計算
  const domain = calculateOccupancyDomain(data);
  const optimalTickCount = calculateOptimalTickCount(domain, 6);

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
        marginBottom: '16px',
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '16px',
          fontWeight: '600',
          color: Text.HighEmphasis,
          marginBottom: '4px',
        }}>
          客席稼働率
        </h3>
        <p style={{
          margin: 0,
          fontSize: '12px',
          color: Text.MediumEmphasis,
        }}>
          営業時間帯ごとの稼働率（%）
        </p>
      </div>

      {/* グラフ */}
      <div style={{ height: '240px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={Border.LowEmphasis} />
            <XAxis
              dataKey="timeSlot"
              tick={{ fontSize: 12, fill: Text.MediumEmphasis }}
              axisLine={{ stroke: Border.LowEmphasis }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: Text.MediumEmphasis }}
              axisLine={{ stroke: Border.LowEmphasis }}
              domain={domain}
              interval={0}
              tickCount={optimalTickCount}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: Surface.Primary,
                border: `1px solid ${Border.LowEmphasis}`,
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelStyle={{ color: Text.HighEmphasis }}
              formatter={(value: number) => [`${value}%`, '']}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px' }}
            />
            <Line
              type="linear"
              dataKey="current"
              stroke={Object.AccentPrimary}
              strokeWidth={3}
              dot={{ fill: Object.AccentPrimary, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: Object.AccentPrimary, strokeWidth: 2 }}
              name="本日"
            />
            <Line
              type="linear"
              dataKey="previousDay"
              stroke={Object.MediumEmphasis}
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: Object.MediumEmphasis, strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, stroke: Object.MediumEmphasis, strokeWidth: 2 }}
              name="前日"
            />
            <Line
              type="linear"
              dataKey="previousWeek"
              stroke={Object.LowEmphasis}
              strokeWidth={2}
              strokeDasharray="2 2"
              dot={{ fill: Object.LowEmphasis, strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, stroke: Object.LowEmphasis, strokeWidth: 2 }}
              name="先週同曜日"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OccupancyChart;