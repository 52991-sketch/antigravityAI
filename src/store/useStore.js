import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Mock initial data
const initialStudents = [
  { id: '1', studentId: '6601', firstName: 'Somchai', lastName: 'Jaidee', nickname: 'Chai', grade: '10', address: '123 Sukhumvit Rd, BKK', distance: '5km', status: 'Active' },
  { id: '2', studentId: '6602', firstName: 'Somsri', lastName: 'Rakdee', nickname: 'Sri', grade: '10', address: '456 Phaya Thai, BKK', distance: '2km', status: 'Active' },
];

export const useStore = create(
  persist(
    (set) => ({
      theme: 'light',
      primaryColor: 'indigo', // default
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setPrimaryColor: (color) => set({ primaryColor: color }),
      
      students: initialStudents,
      addStudent: (student) => set((state) => ({ students: [...state.students, { ...student, id: Date.now().toString() }] })),
      updateStudent: (id, updated) => set((state) => ({
        students: state.students.map(s => s.id === id ? { ...s, ...updated } : s)
      })),
      deleteStudent: (id) => set((state) => ({
        students: state.students.filter(s => s.id !== id)
      })),
    }),
    {
      name: 'class-manager-storage',
    }
  )
);
