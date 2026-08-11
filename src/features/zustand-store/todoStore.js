import { create } from 'zustand';
import { createInitialTodos } from '@/features/shared/todoData.js';

// TODO 1: 아래 createTodoStore 전체를 수정하세요.
// set을 매개변수로 받고, toggleTodo는 map과 객체 전개로,
// clearCompleted는 filter로 새 상태를 반환합니다.
const createTodoStore = () => ({
  todos: createInitialTodos(),
  toggleTodo: () => {},
  clearCompleted: () => {},
});

export const useTodoStore = create(createTodoStore);
