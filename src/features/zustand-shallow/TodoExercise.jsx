import TodoPanel from '@/features/shared/TodoPanel.jsx';
import { useTodoStore } from '@/features/zustand-shallow/todoStore.js';

// TODO 1: zustand/react/shallow에서 useShallow를 가져오세요.

export default function TodoExercise() {
  // TODO 2: 남은 수는 primitive selector로 직접 구독하세요.
  // TODO 3: todos와 두 action은 useShallow로 감싼 객체 selector로 구독하세요.
  const todos = useTodoStore((state) => state.todos);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const clearCompleted = useTodoStore((state) => state.clearCompleted);
  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <TodoPanel
      titleId="zustand-shallow-todo-title"
      todos={todos}
      remainingCount={remainingCount}
      toggleTodo={toggleTodo}
      clearCompleted={clearCompleted}
    />
  );
}
