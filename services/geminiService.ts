
import { GoogleGenAI } from "@google/genai";
import { BehaviorLog, Student } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBehaviorSummary = async (logs: BehaviorLog[], studentName: string) => {
  try {
    const prompt = `
      Berikut adalah catatan perilaku siswa bernama ${studentName}:
      ${logs.map(l => `- ${l.date}: ${l.type} (${l.category}) - ${l.note}`).join('\n')}

      Berdasarkan catatan di atas, buatlah ringkasan karakter siswa ini dalam 2-3 kalimat yang profesional untuk laporan wali kelas.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Gagal menghasilkan ringkasan.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Terjadi kesalahan saat menghubungi asisten AI.";
  }
};

export const generateMonthlyReport = async (stats: any) => {
  try {
    const prompt = `
      Buatlah narasi singkat untuk laporan bulanan wali kelas berdasarkan data berikut:
      - Total Siswa: ${stats.totalStudents}
      - Rata-rata Kehadiran: ${stats.avgAttendance}%
      - Catatan Positif: ${stats.positiveLogs}
      - Catatan Negatif: ${stats.negativeLogs}
      
      Gunakan gaya bahasa formal dan edukatif.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    return "Gagal menghasilkan laporan otomatis.";
  }
};
