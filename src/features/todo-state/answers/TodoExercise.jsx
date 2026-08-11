import { useShallow } from 'zustand/react/shallow';
import { useTodoStore } from '@/features/todo-state/todoStore.js';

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

  const completedCount = todos.length - remainingCount;

  return (
    <section className="exerciseCard" aria-labelledby="todo-title">
      <div className="exerciseHeading">
        <div>
          <h2 id="todo-title">오늘의 할 일</h2>
          <p className="summary">완료 상태를 바꾸고 목록을 정리해 보세요.</p>
        </div>
        <span className="countBadge">남은 할 일 {remainingCount}개</span>
      </div>

      <ul className="todoList">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={todo.completed ? 'todoRow completed' : 'todoRow'}
          >
            <div className="todoCopy">
              <p className="todoMeta">
                {todo.completed ? '완료됨' : '진행 중'}
              </p>
              <p className="todoTitle">{todo.title}</p>
            </div>
            <button
              className="button"
              type="button"
              aria-pressed={todo.completed}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.completed ? '완료 취소' : '완료하기'}
            </button>
          </li>
        ))}
      </ul>

      <div className="exerciseFooter">
        <button
          className="button buttonPrimary"
          type="button"
          disabled={completedCount === 0}
          onClick={clearCompleted}
        >
          완료 항목 지우기
        </button>
      </div>
    </section>
  );
}
