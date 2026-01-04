
import React, { useState } from 'react';
import { Search, Plus, UserPlus, Filter, MoreVertical, Edit2, Trash2, Phone, MapPin } from 'lucide-react';
import { mockStudents } from '../mockData';
import { Student } from '../types';

const Students: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [students] = useState<Student[]>(mockStudents);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.nisn.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Biodata Siswa</h2>
          <p className="text-slate-500">Kelola informasi profil dan data diri siswa kelas XII IPA 1</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-md shadow-indigo-200">
          <UserPlus className="w-5 h-5" />
          Tambah Siswa
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Cari nama atau NISN siswa..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-400 transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="w-5 h-5" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <div key={student.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all group">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-bold ring-4 ring-indigo-50">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg leading-tight">{student.name}</h4>
                    <p className="text-sm text-slate-500 font-medium">NISN: {student.nisn}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 mt-1 rounded text-xs font-bold ${student.gender === 'L' ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'}`}>
                      {student.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                    </span>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{student.phone}</span>
                </div>
                <div className="flex items-start gap-3 text-slate-600 text-sm">
                  <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                  <span className="flex-1">{student.address}</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 px-6 py-4 flex justify-between border-t border-slate-100">
              <button className="text-indigo-600 font-semibold text-sm hover:underline">Lihat Detail</button>
              <div className="flex gap-2">
                <button className="p-2 text-slate-500 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Students;
