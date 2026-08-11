import { create } from 'zustand';
import { createInitialTodos } from '@/features/shared/todoData.js';

const createTodoStore = (set) => ({
  todos: createInitialTodos(),
  toggleTodo: (todoId) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
      ),
    })),
  clearCompleted: () =>
    set((state) => ({
      todos: state.todos.filter((todo) => !todo.completed),
    })),
});

export const useTodoStore = create(createTodoStore);
