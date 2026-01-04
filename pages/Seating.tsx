
import React, { useState } from 'react';
import { User, Move, RefreshCw } from 'lucide-react';
import { mockStudents } from '../mockData';

const Seating: React.FC = () => {
  const rows = 4;
  const cols = 5;

  // Initialize a grid
  const initialGrid = Array.from({ length: rows }, (_, r) => 
    Array.from({ length: cols }, (_, c) => {
      const studentIdx = r * cols + c;
      return mockStudents[studentIdx] || null;
    })
  );

  const [grid] = useState(initialGrid);

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Denah Tempat Duduk</h2>
          <p className="text-slate-500">Atur tata letak meja dan kursi siswa</p>
        </div>
        <div className="flex gap-3">
          <button className="p-3 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors border">
            <RefreshCw className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold">
            <Move className="w-5 h-5" /> Edit Denah
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Whiteboard / Front */}
        <div className="w-full py-4 bg-slate-200 rounded-lg text-slate-500 font-bold text-center uppercase tracking-widest text-sm shadow-inner">
          Papan Tulis / Meja Guru
        </div>

        {/* Seating Grid */}
        <div className="grid grid-cols-5 gap-8">
          {grid.map((row, rIdx) => (
            row.map((student, cIdx) => (
              <div 
                key={`${rIdx}-${cIdx}`}
                className={`aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-3 transition-all ${
                  student 
                  ? 'bg-white border-indigo-200 shadow-sm hover:shadow-md hover:border-indigo-400' 
                  : 'bg-slate-50 border-slate-200 opacity-50'
                }`}
              >
                {student ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mb-2">
                      <User className="w-6 h-6" />
                    </div>
                    <p className="text-[10px] font-bold text-center text-slate-800 line-clamp-2 uppercase">{student.name}</p>
                  </>
                ) : (
                  <div className="text-[10px] font-medium text-slate-400">Kosong</div>
                )}
              </div>
            ))
          ))}
        </div>
      </div>
    </div>
  );
};

export default Seating;
