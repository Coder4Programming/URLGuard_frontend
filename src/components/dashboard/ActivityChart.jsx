import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Activity } from 'lucide-react';
import './ActivityChart.css';

export default function ActivityChart({ data = [] }) {
  return (
    <div className="ug-card ug-chart-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold">Scanning Activity</h2>
          <p className="text-xs text-slate-400">
            Daily scan volume from your persisted scan history
          </p>
        </div>
      </div>

      {!data.length ? (
        <div className="ug-activity-empty">
          <Activity className="w-8 h-8 text-slate-500 mb-2" />
          <p className="text-sm font-medium text-slate-300">No scanning activity logged</p>
          <p className="text-xs text-slate-400 max-w-xs mt-1">
            No fabricated activity points are displayed. Live timeline metrics populate from
            <code className="text-[#00D4FF] mx-1">/api/dashboard/activity</code>.
          </p>
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="ugActivityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#243247" />
              <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} />
              <YAxis stroke="#94A3B8" fontSize={12} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111C2E',
                  borderColor: '#243247',
                  borderRadius: '8px',
                  color: '#F8FAFC',
                }}
              />
              <Area
                type="monotone"
                dataKey="scans"
                stroke="#00D4FF"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#ugActivityGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
