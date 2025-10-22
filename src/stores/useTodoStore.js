import { create } from "zustand";
import { persist } from "zustand/middleware";

const useTodoStore = create(
  persist(
    (set) => ({
      tasks: [
        // { id: 1, name: "Learn HTML", isDone: false },
        // { id: 2, name: "Learn CSS", isDone: false },
        // { id: 3, name: "Learn JavaScript", isDone: false },
        // { id: 4, name: "Build a project", isDone: false },
        // { id: 5, name: "Review and improve", isDone: false },
      ],
      addTask: (newTask) =>
        set((state) => ({ tasks: [...state.tasks, newTask] })),
      removeTask: (id) =>
        set((state) => ({ tasks: state.tasks.filter((el) => el.id !== id) })),
      doneTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((item) =>
            item.id === id ? { ...item, isDone: !item.isDone } : item
          ),
        })),
    }),
    {
      name: "todo-storage", // key used in localStorage
    }
  )
);

export default useTodoStore;
