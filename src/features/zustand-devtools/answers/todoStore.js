import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createInitialTodos } from '@/features/shared/todoData.js';

const createTodoStore = (set) => ({
  todos: createInitialTodos(),
  toggleTodo: (todoId) =>
    set(
      (state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
        ),
      }),
      undefined,
      'todos/toggleTodo',
    ),
  clearCompleted: () =>
    set(
      (state) => ({
        todos: state.todos.filter((todo) => !todo.completed),
      }),
      undefined,
      'todos/clearCompleted',
    ),
});

export const useTodoStore = create(
  devtools(createTodoStore, {
    name: 'todoDevtoolsPracticeStore',
    enabled: import.meta.env.DEV,
  }),
);
