
export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa';

export interface Student {
  id: string;
  name: string;
  nisn: string;
  gender: 'L' | 'P';
  phone: string;
  address: string;
  photo?: string;
}

export interface AttendanceRecord {
  date: string;
  studentId: string;
  status: AttendanceStatus;
}

export interface BehaviorLog {
  id: string;
  studentId: string;
  date: string;
  category: 'Sikap' | 'Karakter' | 'Akademik';
  type: 'Positif' | 'Negatif';
  note: string;
}

export interface ScheduleItem {
  day: string;
  time: string;
  subject: string;
  teacher: string;
}

export interface SeatingPosition {
  studentId: string | null;
  row: number;
  col: number;
}

export interface MutationRecord {
  id: string;
  studentId: string;
  date: string;
  type: 'Masuk' | 'Keluar';
  reason: string;
}

export interface PicketRecord {
  id: string;
  date: string;
  studentNames: string[];
  isDone: boolean;
}
