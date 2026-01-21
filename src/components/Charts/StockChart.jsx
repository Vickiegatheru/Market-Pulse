import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const StockChart = ({ data, color = "#6366f1" }) => { // Default indigo color
  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-500">No history available</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="chartColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={color} stopOpacity={0}/>
          </linearGradient>
        </defs>
        
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
        
        <XAxis 
          dataKey="date" 
          hide // Hide dates on X axis for cleaner look (optional)
        />
        
        <YAxis 
          domain={['auto', 'auto']} 
          orientation="right" 
          tick={{ fill: '#9ca3af', fontSize: 12 }} 
          tickFormatter={(number) => `$${number.toFixed(0)}`}
          axisLine={false}
          tickLine={false}
        />
        
        <Tooltip 
          contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
          itemStyle={{ color: '#fff' }}
          formatter={(value) => [`$${value.toFixed(2)}`, 'Price']}
        />
        
        <Area 
          type="monotone" 
          dataKey="price" 
          stroke={color} 
          fillOpacity={1} 
          fill="url(#chartColor)" 
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default StockChart;