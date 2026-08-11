import { useShallow } from 'zustand/react/shallow';
import TodoPanel from '@/features/shared/TodoPanel.jsx';
import { useTodoStore } from '@/features/zustand-shallow/todoStore.js';

export default function TodoExercise() {
  const remainingCount = useTodoStore(
    (state) => state.todos.filter((todo) => !todo.completed).length,
  );
  const { todos, toggleTodo, clearCompleted } = useTodoStore(
    useShallow((state) => ({
      todos: state.todos,
      toggleTodo: state.toggleTodo,
      clearCompleted: state.clearCompleted,
    })),
  );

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
