import { create } from 'zustand';
import { createInitialTodos } from '@/features/shared/todoData.js';

// TODO 1: zustand/middleware에서 devtools를 가져오세요.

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

// TODO 2: 두 set 호출을 set(updater, undefined, 'action 이름') 형태로 바꾸세요.
// action 이름은 각각 'todos/toggleTodo', 'todos/clearCompleted'입니다.
// TODO 3: createTodoStore를 devtools로 감싸고
// name: 'todoDevtoolsPracticeStore', enabled: import.meta.env.DEV를 지정하세요.
export const useTodoStore = create(createTodoStore);
