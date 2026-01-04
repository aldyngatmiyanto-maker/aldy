
import React, { useState } from 'react';
import { ArrowLeftRight, UserCheck, Calendar, Info, Clock, Plus } from 'lucide-react';
import { mockStudents } from '../mockData';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'piket' | 'mutasi'>('piket');

  return (
    <div className="space-y-6 animate-in slide-in-from-left-4 duration-500">
      <div className="flex gap-1 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm w-fit">
        <button 
          onClick={() => setActiveTab('piket')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'piket' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          Buku Piket
        </button>
        <button 
          onClick={() => setActiveTab('mutasi')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'mutasi' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          Mutasi Siswa
        </button>
      </div>

      {activeTab === 'piket' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">Petugas Piket Hari Ini</h3>
              <div className="text-indigo-600 font-bold bg-indigo-50 px-3 py-1 rounded-lg text-xs">SENIN</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {mockStudents.slice(0, 6).map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{s.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-tight">Regu A</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-3xl text-white">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" /> Pengingat Piket
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                  Membersihkan papan tulis setelah pelajaran berakhir.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                  Membuang sampah di tempat sampah kelas.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                  Menyiram tanaman di koridor depan kelas.
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-800">Riwayat Mutasi Siswa</h3>
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold">
              <Plus className="w-4 h-4" /> Tambah Data Mutasi
            </button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-4">Tgl Mutasi</th>
                <th className="px-6 py-4">Nama Siswa</th>
                <th className="px-6 py-4">Jenis</th>
                <th className="px-6 py-4">Keterangan / Alasan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-sm font-medium text-slate-500">12 Jan 2024</td>
                <td className="px-6 py-4 font-bold text-slate-800">Putra Pratama</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-rose-50 text-rose-600 text-[10px] font-black rounded uppercase">Keluar</span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">Pindah ke SMAN 1 Jakarta (Ikut Orang Tua)</td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-sm font-medium text-slate-500">05 Feb 2024</td>
                <td className="px-6 py-4 font-bold text-slate-800">Sarah Wijaya</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded uppercase">Masuk</span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">Pindahan dari SMAN 3 Bandung</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;
