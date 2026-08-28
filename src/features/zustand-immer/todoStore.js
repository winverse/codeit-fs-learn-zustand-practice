import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { createInitialTodos } from '@/features/shared/todoData.js';

// TODO 1: zustand/middleware/immer에서 immer를 가져오세요.

const createTodoStore = (set) => ({
  todos: createInitialTodos(),
  // TODO 2: 이 action을 draft 변경 방식으로 리팩터링하세요.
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
  // TODO 3: 이 action을 draft 변경 방식으로 리팩터링하세요.
  clearCompleted: () =>
    set(
      (state) => ({
        todos: state.todos.filter((todo) => !todo.completed),
      }),
      undefined,
      'todos/clearCompleted',
    ),
});

// TODO 4: createTodoStore를 immer로 감싼 뒤 devtools에 전달하세요.
export const useTodoStore = create(
  devtools(createTodoStore, {
    name: 'todoImmerPracticeStore',
    enabled: import.meta.env.DEV,
  }),
);
