
import React, { useState } from 'react';
import { Calendar, Save, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import { mockStudents } from '../mockData';
import { AttendanceStatus } from '../types';

const Attendance: React.FC = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(
    Object.fromEntries(mockStudents.map(s => [s.id, 'Hadir']))
  );

  const stats = {
    hadir: Object.values(attendance).filter(s => s === 'Hadir').length,
    izin: Object.values(attendance).filter(s => s === 'Izin').length,
    sakit: Object.values(attendance).filter(s => s === 'Sakit').length,
    alpa: Object.values(attendance).filter(s => s === 'Alpa').length,
  };

  const updateStatus = (studentId: string, status: AttendanceStatus) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
            <Calendar className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Input Presensi</h2>
            <input 
              type="date" 
              className="mt-1 text-slate-500 font-medium outline-none border-none p-0 focus:ring-0"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 flex-wrap justify-center">
          {[
            { label: 'Hadir', count: stats.hadir, color: 'emerald', icon: CheckCircle2 },
            { label: 'Izin', count: stats.izin, color: 'blue', icon: Clock },
            { label: 'Sakit', count: stats.sakit, color: 'amber', icon: AlertCircle },
            { label: 'Alpa', count: stats.alpa, color: 'rose', icon: XCircle },
          ].map((s, i) => (
            <div key={i} className={`flex items-center gap-3 px-4 py-2 bg-${s.color}-50 text-${s.color}-700 rounded-xl border border-${s.color}-100`}>
              <s.icon className="w-4 h-4" />
              <div className="text-xs font-bold uppercase tracking-wider">{s.label}</div>
              <div className="text-lg font-black">{s.count}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">No</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Siswa</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Status Kehadiran</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockStudents.map((student, idx) => (
              <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-slate-500 font-medium">{idx + 1}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{student.name}</p>
                      <p className="text-xs text-slate-500">{student.nisn}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AttendanceStatus[]).map((status) => (
                      <button
                        key={status}
                        onClick={() => updateStatus(student.id, status)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          attendance[student.id] === status
                            ? status === 'Hadir' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' :
                              status === 'Izin' ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' :
                              status === 'Sakit' ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' :
                              'bg-rose-500 text-white shadow-lg shadow-rose-200'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-xl shadow-indigo-100">
          <Save className="w-5 h-5" />
          Simpan Absensi
        </button>
      </div>
    </div>
  );
};

export default Attendance;
