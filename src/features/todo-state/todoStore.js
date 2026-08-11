import { create } from 'zustand';

// TODO 1: `immer`의 produce와 `zustand/middleware`의 devtools를 import하세요.

const initialTodos = [
  { id: 1, title: '강의 노트 정리하기', completed: false },
  { id: 2, title: '실습 코드 실행하기', completed: true },
  { id: 3, title: '퀴즈 오답 복습하기', completed: false },
];

const createTodoStore = () => ({
  todos: initialTodos,

  // TODO 2: set과 produce를 사용해 해당 할 일의 completed를 반대로 바꾸세요.
  // set의 action 이름은 `todos/toggleTodo`로 지정합니다.
  toggleTodo: () => {},

  // TODO 3: set과 produce를 사용해 완료된 할 일만 제거하세요.
  // set의 action 이름은 `todos/clearCompleted`로 지정합니다.
  clearCompleted: () => {},
});

// TODO 4: createTodoStore를 devtools로 감싸세요.
// store 이름은 `todoPracticeStore`, enabled는 import.meta.env.DEV로 지정합니다.
export const useTodoStore = create(createTodoStore);
