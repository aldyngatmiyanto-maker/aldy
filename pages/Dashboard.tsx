
import React from 'react';
import { Users, UserCheck, UserX, AlertCircle, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Sen', hadir: 34, alpa: 2 },
  { name: 'Sel', hadir: 32, alpa: 4 },
  { name: 'Rab', hadir: 35, alpa: 1 },
  { name: 'Kam', hadir: 36, alpa: 0 },
  { name: 'Jum', hadir: 33, alpa: 3 },
];

const Dashboard: React.FC<{ onNavigate: (page: any) => void }> = ({ onNavigate }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Siswa', value: '36', sub: 'XII IPA 1', icon: Users, color: 'indigo' },
          { label: 'Hadir Hari Ini', value: '34', sub: '94% Persentase', icon: UserCheck, color: 'emerald' },
          { label: 'Ketidakhadiran', value: '2', sub: 'Bulan ini: 12', icon: UserX, color: 'rose' },
          { label: 'Catatan Siswa', value: '8', sub: '3 Perlu tindak lanjut', icon: AlertCircle, color: 'amber' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs">
              <span className="text-emerald-600 font-bold flex items-center mr-1">
                <TrendingUp className="w-3 h-3 mr-1" /> +2%
              </span>
              <span className="text-slate-400">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Trend Kehadiran Mingguan</h3>
              <p className="text-sm text-slate-500">Visualisasi tingkat kehadiran siswa dalam 5 hari terakhir</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-2 outline-none">
              <option>Minggu Ini</option>
              <option>Minggu Lalu</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHadir" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="hadir" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorHadir)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions / Schedule */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Agenda Hari Ini</h3>
          <div className="space-y-4 flex-1">
            {[
              { time: '07:30', title: 'Apel Pagi & Doa', color: 'indigo' },
              { time: '08:00', title: 'Matematika - XII IPA 1', color: 'emerald' },
              { time: '10:00', title: 'Istirahat', color: 'slate' },
              { time: '10:30', title: 'Fisika - Lab Fisika', color: 'rose' },
              { time: '13:00', title: 'Bimbingan Wali Kelas', color: 'amber' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="text-sm font-medium text-slate-400 w-12 pt-1">{item.time}</div>
                <div className="relative flex-1 pb-4">
                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 bg-slate-100 group-last:hidden`}></div>
                  <div className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full border-2 border-white bg-${item.color}-500 shadow-sm`}></div>
                  <div className="ml-4 p-3 bg-slate-50 rounded-xl group-hover:bg-slate-100 transition-colors">
                    <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => onNavigate('schedule')}
            className="w-full mt-6 py-3 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2"
          >
            Lihat Jadwal Lengkap <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
