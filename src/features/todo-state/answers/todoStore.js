import { produce } from 'immer';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const initialTodos = [
  { id: 1, title: '강의 노트 정리하기', completed: false },
  { id: 2, title: '실습 코드 실행하기', completed: true },
  { id: 3, title: '퀴즈 오답 복습하기', completed: false },
];

const createTodoStore = (set) => ({
  todos: initialTodos,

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
    name: 'todoPracticeStore',
    enabled: import.meta.env.DEV,
  }),
);
