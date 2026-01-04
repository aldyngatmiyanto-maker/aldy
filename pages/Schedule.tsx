
import React from 'react';
import { mockSchedule } from '../mockData';

const Schedule: React.FC = () => {
  const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Jadwal Pelajaran</h2>
        <p className="text-slate-500">Tahun Ajaran 2023/2024 - Semester Ganjil</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {days.map((day) => (
          <div key={day} className="space-y-4">
            <div className="bg-indigo-600 text-white p-4 rounded-2xl shadow-lg shadow-indigo-100">
              <h3 className="font-bold text-center">{day}</h3>
            </div>
            
            <div className="space-y-3">
              {mockSchedule.filter(s => s.day === day).length > 0 ? (
                mockSchedule.filter(s => s.day === day).map((item, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-colors shadow-sm group">
                    <div className="text-[10px] font-black text-indigo-500 uppercase tracking-tighter mb-1">{item.time}</div>
                    <h4 className="font-bold text-slate-800 text-sm group-hover:text-indigo-700 transition-colors">{item.subject}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.teacher}</p>
                  </div>
                ))
              ) : (
                <div className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                  Tidak ada jadwal
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;
