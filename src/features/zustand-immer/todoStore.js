import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createInitialTodos } from '@/features/shared/todoData.js';

// TODO 1: immer에서 produce를 가져오세요.

const createTodoStore = (set) => ({
  todos: createInitialTodos(),
  // TODO 2: 이 action을 produce의 draft 변경 방식으로 리팩터링하세요.
  toggleTodo: (todoId) =>
    set(
      (state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
        ),
      }),
      false,
      'todos/toggleTodo',
    ),
  // TODO 3: 이 action을 produce의 draft 변경 방식으로 리팩터링하세요.
  clearCompleted: () =>
    set(
      (state) => ({
        todos: state.todos.filter((todo) => !todo.completed),
      }),
      false,
      'todos/clearCompleted',
    ),
});

export const useTodoStore = create(
  devtools(createTodoStore, {
    name: 'todoImmerPracticeStore',
    enabled: import.meta.env.DEV,
  }),
);
