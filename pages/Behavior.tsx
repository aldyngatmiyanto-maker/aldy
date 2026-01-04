
import React, { useState } from 'react';
import { MessageSquarePlus, Sparkles, Filter, MoreHorizontal, User } from 'lucide-react';
import { mockStudents } from '../mockData';
import { BehaviorLog } from '../types';
import { generateBehaviorSummary } from '../services/geminiService';

const Behavior: React.FC = () => {
  const [logs, setLogs] = useState<BehaviorLog[]>([
    { id: '1', studentId: '1', date: '2024-03-20', category: 'Karakter', type: 'Positif', note: 'Membantu merapikan bangku teman' },
    { id: '2', studentId: '1', date: '2024-03-21', category: 'Akademik', type: 'Positif', note: 'Nilai ulangan matematika 100' },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState('');

  const handleAiSummary = async () => {
    setIsGenerating(true);
    const result = await generateBehaviorSummary(logs.filter(l => l.studentId === '1'), 'Ahmad Fauzi');
    setSummary(result);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">Log Catatan Siswa</h2>
            <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold">
              <MessageSquarePlus className="w-4 h-4" /> Tambah Catatan
            </button>
          </div>

          <div className="space-y-4">
            {logs.map(log => (
              <div key={log.id} className="bg-white p-5 rounded-2xl border border-slate-100 flex gap-4 hover:border-indigo-200 transition-colors">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${log.type === 'Positif' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800">{mockStudents.find(s => s.id === log.studentId)?.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{log.date} • {log.category}</p>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                  </div>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">{log.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-xl shadow-indigo-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-white/20 rounded-lg">
                <Sparkles className="w-5 h-5 text-indigo-100" />
              </div>
              <h3 className="font-bold text-lg">AI Character Summary</h3>
            </div>
            <p className="text-sm text-indigo-100 leading-relaxed mb-6">
              Gunakan asisten AI untuk meringkas karakter siswa berdasarkan log catatan yang ada untuk pengisian rapor.
            </p>
            
            <div className="bg-white/10 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3 text-sm mb-1">
                <User className="w-4 h-4" />
                <span>Analisis untuk:</span>
              </div>
              <select className="w-full bg-transparent border-none p-0 focus:ring-0 font-bold outline-none cursor-pointer">
                {mockStudents.map(s => <option key={s.id} value={s.id} className="text-slate-800">{s.name}</option>)}
              </select>
            </div>

            <button 
              onClick={handleAiSummary}
              disabled={isGenerating}
              className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isGenerating ? 'Menganalisis...' : 'Hasilkan Ringkasan AI'}
            </button>
          </div>

          {summary && (
            <div className="bg-white p-6 rounded-2xl border-2 border-indigo-100 animate-in slide-in-from-top-4">
              <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">AI Recommendation</h4>
              <p className="text-slate-700 text-sm italic leading-loose">"{summary}"</p>
              <button className="mt-4 text-xs font-bold text-slate-400 hover:text-indigo-600 uppercase">Salin Teks</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Behavior;
