import { createInitialTodos } from '@/features/shared/todoData.js';
import TodoPanel from '@/features/shared/TodoPanel.jsx';

// TODO 2: createInitialTodos import와 아래 세 const를 제거하세요.
// useTodoStore를 가져온 뒤 컴포넌트 안에서 todos와 두 action을 하나씩 꺼냅니다.
const todos = createInitialTodos();
const toggleTodo = () => {};
const clearCompleted = () => {};

export default function TodoExercise() {
  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <TodoPanel
      titleId="zustand-store-todo-title"
      todos={todos}
      remainingCount={remainingCount}
      toggleTodo={toggleTodo}
      clearCompleted={clearCompleted}
    />
  );
}
