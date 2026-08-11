import { produce } from 'immer';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createInitialTodos } from '@/features/shared/todoData.js';

const createTodoStore = (set) => ({
  todos: createInitialTodos(),
  toggleTodo: (todoId) =>
    set(
      produce((state) => {
        const todo = state.todos.find((item) => item.id === todoId);

        if (todo) {
          todo.completed = !todo.completed;
        }
      }),
      false,
      'todos/toggleTodo',
    ),
  clearCompleted: () =>
    set(
      produce((state) => {
        state.todos = state.todos.filter((todo) => !todo.completed);
      }),
      false,
      'todos/clearCompleted',
    ),
});

export const useTodoStore = create(
  devtools(createTodoStore, {
    name: 'todoShallowPracticeStore',
    enabled: import.meta.env.DEV,
  }),
);
