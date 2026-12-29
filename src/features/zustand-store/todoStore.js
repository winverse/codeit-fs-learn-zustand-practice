import { create } from 'zustand';
import { createInitialTodos } from '@/features/shared/todoData.js';

// TODO 1: 아래 createTodoStore 전체를 수정하세요.
// set을 매개변수로 받고, toggleTodo는 map()으로,
// clearCompleted는 filter()로 새 배열을 만들어 돌려줍니다.
const createTodoStore = () => ({
  todos: createInitialTodos(),
  toggleTodo: () => {},
  clearCompleted: () => {},
});

export const useTodoStore = create(createTodoStore);
