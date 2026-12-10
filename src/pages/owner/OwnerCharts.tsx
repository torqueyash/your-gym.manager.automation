import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity, Users, PieChart as PieIcon } from 'lucide-react';
import { revenueByMonth, attendanceTrend, membershipGrowth, memberSplit } from '@/mock-data/mockData';

const axisStyle = { fill: '#6B7280', fontSize: 11, fontWeight: 700 };
const tooltipStyle = {
  backgroundColor: '#1C212A',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 12,
  color: '#fff',
  fontSize: 13,
  fontWeight: 700,
};

function ChartCard({ icon, title, children, delay }: { icon: React.ReactNode; title: string; children: React.ReactNode; delay: number }) {
  return (
    <div style={{ animationDelay: `${delay}ms` }} className="bg-ink-850 border border-white/[0.06] rounded-card shadow-card p-5 animate-fade-up">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0">{icon}</span>
        <h3 className="font-bold text-[15px]">{title}</h3>
      </div>
      {children}
    </div>
  );
}

export default function OwnerCharts() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <ChartCard icon={<TrendingUp size={18} />} title="Monthly Revenue" delay={0}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={revenueByMonth} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v / 1000}k`} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']} cursor={{ fill: 'rgba(198,255,0,0.06)' }} />
            <Bar dataKey="revenue" fill="#C6FF00" radius={[8, 8, 0, 0]} maxBarSize={38} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard icon={<Activity size={18} />} title="Attendance Trends" delay={40}>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={attendanceTrend} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="day" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} check-ins`, 'Attendance']} cursor={{ fill: 'rgba(198,255,0,0.06)' }} />
            <Bar dataKey="checkins" fill="#DFFF66" radius={[8, 8, 0, 0]} maxBarSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard icon={<Users size={18} />} title="Membership Growth" delay={80}>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={membershipGrowth} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={axisStyle} axisLine={false} tickLine={false} />
            <YAxis tick={axisStyle} axisLine={false} tickLine={false} domain={[180, 260]} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} members`, 'Total']} />
            <Line type="monotone" dataKey="members" stroke="#C6FF00" strokeWidth={3} dot={{ fill: '#C6FF00', r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard icon={<PieIcon size={18} />} title="Active vs Inactive" delay={120}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={memberSplit} dataKey="value" innerRadius={58} outerRadius={88} paddingAngle={3} strokeWidth={0}>
              <Cell fill="#C6FF00" />
              <Cell fill="#323B4A" />
            </Pie>
            <Tooltip contentStyle={tooltipStyle} formatter={(v, name) => [`${v} members`, name]} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 -mt-4 pb-2">
          <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400"><span className="w-3 h-3 rounded-sm bg-lime" /> Active (218)</span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400"><span className="w-3 h-3 rounded-sm bg-ink-600" /> Inactive (32)</span>
        </div>
      </ChartCard>
    </div>
  );
}
