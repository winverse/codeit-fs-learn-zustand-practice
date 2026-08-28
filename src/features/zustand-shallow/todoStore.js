import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { createInitialTodos } from '@/features/shared/todoData.js';

const createTodoStore = (set) => ({
  todos: createInitialTodos(),
  toggleTodo: (todoId) =>
    set(
      (state) => {
        const todo = state.todos.find((item) => item.id === todoId);

        if (todo) {
          todo.completed = !todo.completed;
        }
      },
      undefined,
      'todos/toggleTodo',
    ),
  clearCompleted: () =>
    set(
      (state) => {
        state.todos = state.todos.filter((todo) => !todo.completed);
      },
      undefined,
      'todos/clearCompleted',
    ),
});

export const useTodoStore = create(
  devtools(immer(createTodoStore), {
    name: 'todoShallowPracticeStore',
    enabled: import.meta.env.DEV,
  }),
);
