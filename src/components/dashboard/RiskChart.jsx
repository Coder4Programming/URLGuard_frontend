import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';
import './RiskChart.css';

const COLORS = {
  Low: '#22C55E',
  Medium: '#F59E0B',
  High: '#EF4444',
};

export default function RiskChart({ data = [] }) {
  const total = data.reduce((acc, item) => acc + (item.value || 0), 0);

  return (
    <div className="ug-card ug-chart-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold">Risk Distribution</h2>
          <p className="text-xs text-slate-400">
            Originates from authenticated MongoDB scan records
          </p>
        </div>
      </div>

      {total === 0 ? (
        <div className="ug-chart-empty">
          <PieIcon className="w-8 h-8 text-slate-500 mb-2" />
          <p className="text-sm font-medium text-slate-300">No recorded scans yet</p>
          <p className="text-xs text-slate-400 max-w-xs mt-1">
            Run scans once the Phase 2 database backend is active to populate live risk
            distribution charts.
          </p>
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={56}
                outerRadius={86}
                paddingAngle={3}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[entry.name] || '#00D4FF'}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111C2E',
                  borderColor: '#243247',
                  borderRadius: '8px',
                  color: '#F8FAFC',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
