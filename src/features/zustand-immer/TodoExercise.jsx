import TodoPanel from '@/features/shared/TodoPanel.jsx';
import { useTodoStore } from '@/features/zustand-immer/todoStore.js';

export default function TodoExercise() {
  const todos = useTodoStore((state) => state.todos);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const clearCompleted = useTodoStore((state) => state.clearCompleted);
  const remainingCount = todos.filter((todo) => !todo.completed).length;

  return (
    <TodoPanel
      titleId="zustand-immer-todo-title"
      todos={todos}
      remainingCount={remainingCount}
      toggleTodo={toggleTodo}
      clearCompleted={clearCompleted}
    />
  );
}
