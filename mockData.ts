
import { Student, ScheduleItem } from './types';

export const mockStudents: Student[] = [
  { id: '1', name: 'Ahmad Fauzi', nisn: '0012345678', gender: 'L', phone: '08123456789', address: 'Jl. Merdeka No. 1' },
  { id: '2', name: 'Budi Santoso', nisn: '0012345679', gender: 'L', phone: '08123456780', address: 'Jl. Sudirman No. 5' },
  { id: '3', name: 'Citra Lestari', nisn: '0012345680', gender: 'P', phone: '08123456781', address: 'Jl. Thamrin No. 10' },
  { id: '4', name: 'Dewi Rahmawati', nisn: '0012345681', gender: 'P', phone: '08123456782', address: 'Jl. Diponegoro No. 2' },
  { id: '5', name: 'Eko Wahyudi', nisn: '0012345682', gender: 'L', phone: '08123456783', address: 'Jl. Gajah Mada No. 15' },
];

export const mockSchedule: ScheduleItem[] = [
  { day: 'Senin', time: '07:30 - 09:00', subject: 'Matematika', teacher: 'Ibu Ratna' },
  { day: 'Senin', time: '09:00 - 10:30', subject: 'Bahasa Indonesia', teacher: 'Pak Joko' },
  { day: 'Selasa', time: '07:30 - 09:00', subject: 'Fisika', teacher: 'Pak Anton' },
  { day: 'Selasa', time: '09:00 - 10:30', subject: 'Kimia', teacher: 'Ibu Sari' },
  { day: 'Rabu', time: '07:30 - 09:00', subject: 'Sejarah', teacher: 'Pak Bambang' },
  { day: 'Rabu', time: '09:00 - 10:30', subject: 'Geografi', teacher: 'Ibu Mega' },
];
