
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  ClipboardList, 
  Table2, 
  BarChart3, 
  Settings, 
  ArrowLeftRight, 
  Clock, 
  ChevronRight,
  UserCircle,
  Calendar as CalendarIcon,
  LogOut,
  Bell
} from 'lucide-react';

import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Behavior from './pages/Behavior';
import Schedule from './pages/Schedule';
import Seating from './pages/Seating';
import Reports from './pages/Reports';
import Admin from './pages/Admin';

type Page = 'dashboard' | 'students' | 'attendance' | 'behavior' | 'schedule' | 'seating' | 'reports' | 'admin';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Data Siswa', icon: Users },
    { id: 'attendance', label: 'Daftar Hadir', icon: CalendarCheck },
    { id: 'behavior', label: 'Catatan Sikap', icon: ClipboardList },
    { id: 'schedule', label: 'Jadwal Pelajaran', icon: Clock },
    { id: 'seating', label: 'Denah Kelas', icon: Table2 },
    { id: 'reports', label: 'Rekap & Laporan', icon: BarChart3 },
    { id: 'admin', label: 'Admin Kelas', icon: ArrowLeftRight },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'students': return <Students />;
      case 'attendance': return <Attendance />;
      case 'behavior': return <Behavior />;
      case 'schedule': return <Schedule />;
      case 'seating': return <Seating />;
      case 'reports': return <Reports />;
      case 'admin': return <Admin />;
      default: return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className={`bg-indigo-900 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col fixed h-full z-20`}>
        <div className="p-6 flex items-center gap-3 border-b border-indigo-800">
          <div className="bg-white/10 p-2 rounded-lg">
            <Users className="w-6 h-6 text-indigo-300" />
          </div>
          {isSidebarOpen && <span className="font-bold text-lg tracking-tight">E-Jurnal Pro</span>}
        </div>

        <nav className="flex-1 mt-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id as Page)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                currentPage === item.id 
                  ? 'bg-indigo-700 text-white shadow-lg' 
                  : 'text-indigo-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-800">
          <button className="w-full flex items-center gap-3 px-3 py-3 text-indigo-200 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <ChevronRight className={`w-5 h-5 transition-transform ${isSidebarOpen ? 'rotate-180' : ''}`} />
            </button>
            <h1 className="text-xl font-semibold text-slate-800 capitalize">
              {menuItems.find(m => m.id === currentPage)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium border-r pr-6 border-slate-200">
              <CalendarIcon className="w-4 h-4" />
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="flex items-center gap-3 ml-2 group cursor-pointer">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-slate-800">Drs. M. Ridwan</p>
                  <p className="text-xs text-slate-500">Wali Kelas XII-A</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:ring-4 group-hover:ring-indigo-50 transition-all">
                  <UserCircle className="w-7 h-7" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

export default App;
