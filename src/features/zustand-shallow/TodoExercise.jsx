import TodoPanel from '@/features/shared/TodoPanel.jsx';
import { useTodoStore } from '@/features/zustand-shallow/todoStore.js';

// TODO 1: zustand/react/shallow에서 useShallow를 가져오세요.

export default function TodoExercise() {
  // TODO 2: 남은 개수를 selector 안에서 세어 숫자로 꺼내세요.
  // TODO 3: todos와 두 action을 객체 하나로 묶고 useShallow로 감싸세요.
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
