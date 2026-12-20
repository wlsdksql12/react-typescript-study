import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface TaskStore {
  tasks: Task[];
  nextId: number;
  addTask: (title: string) => void;
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [
        {
          id: 1,
          title: "Zustand 객체 상태 복습",
          completed: true,
        },
        {
          id: 2,
          title: "배열에 새 항목 추가하기",
          completed: false,
        },
        {
          id: 3,
          title: "완료 상태 변경하기",
          completed: false,
        },
      ],
      nextId: 4,

      addTask: (title: string) => {
        const item = {
          id: get().nextId,
          title: title,
          completed: false,
        };

        set((state) => ({
          tasks: [...state.tasks, item],
          nextId: state.nextId + 1,
        }));
      },

      toggleTask: (id: number) => {
        set((state) => ({
          tasks: state.tasks.map((prev) =>
            prev.id === id ? { ...prev, completed: !prev.completed } : prev,
          ),
        }));
      },

      removeTask: (id: number) => {
        set((state) => ({
          tasks: state.tasks.filter((prev) => prev.id !== id),
        }));
      },
    }),
    {
      name: "study-tasks",
      partialize: (state) => ({
        tasks: state.tasks,
        nextId: state.nextId,
      }),
    },
  ),
);
