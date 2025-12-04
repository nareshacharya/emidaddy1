'use client';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SimpleChartProps {
  data: Array<{ [key: string]: any }>;
  xKey: string;
  yKey: string;
  color?: string;
  height?: number;
  formatValue?: (value: number) => string;
}

export default function SimpleChart({ 
  data, 
  xKey, 
  yKey, 
  color = '#0B63E5',
  height = 300,
  formatValue
}: SimpleChartProps) {
  const defaultFormatter = (value: number) => `₹${(value / 100000).toFixed(0)}L`;
  const valueFormatter = formatValue || defaultFormatter;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`color${yKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={color} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis 
          dataKey={xKey} 
          stroke="#64748b"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="#64748b"
          style={{ fontSize: '12px' }}
          tickFormatter={valueFormatter}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '14px'
          }}
          formatter={(value: any) => [`₹${value.toLocaleString('en-IN')}`, yKey]}
        />
        <Area 
          type="monotone" 
          dataKey={yKey} 
          stroke={color} 
          strokeWidth={2}
          fillOpacity={1} 
          fill={`url(#color${yKey})`} 
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
