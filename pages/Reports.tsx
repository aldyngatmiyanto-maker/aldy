
import React from 'react';
import { Download, FileText, Share2, Filter, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', hadir: 95, alpa: 2, sakit: 3 },
  { name: 'Feb', hadir: 92, alpa: 5, sakit: 3 },
  { name: 'Mar', hadir: 98, alpa: 1, sakit: 1 },
];

const Reports: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Laporan & Rekapitulasi</h2>
          <p className="text-slate-500">Laporan bulanan kehadiran dan perkembangan siswa</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors">
            <Share2 className="w-5 h-5" /> Bagikan
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all">
            <Download className="w-5 h-5" /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800">Perbandingan Kehadiran Per Bulan</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                <ArrowUpRight className="w-3 h-3" /> +4% vs Bulan Lalu
              </span>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Legend />
                <Bar dataKey="hadir" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Hadir (%)" />
                <Bar dataKey="sakit" fill="#fbbf24" radius={[4, 4, 0, 0]} name="Sakit (%)" />
                <Bar dataKey="alpa" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Alpa (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Daftar Dokumen Laporan</h3>
            <div className="space-y-3">
              {[
                { title: 'Laporan Bulanan Maret.pdf', size: '2.4 MB', date: '21 Mar 2024' },
                { title: 'Rekap Absensi Semester 1.xlsx', size: '1.1 MB', date: '15 Jan 2024' },
                { title: 'Buku Mutasi Siswa 2023.pdf', size: '0.8 MB', date: '20 Des 2023' },
              ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-100">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 truncate w-32">{doc.title}</p>
                      <p className="text-[10px] text-slate-500">{doc.date} • {doc.size}</p>
                    </div>
                  </div>
                  <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
