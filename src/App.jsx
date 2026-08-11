import TodoExercise from '@/features/todo-state/TodoExercise.jsx';
import './App.css';

function App() {
  return (
    <div className="appShell">
      <header className="practiceHeader">
        <p className="eyebrow">19. React 웹 사이트 만들기</p>
        <h1>Zustand 상태 관리 종합 실습</h1>
        <p className="intro">
          아래 두 파일의 <code>TODO</code>를 순서대로 해결해 할 일 상태를 연결해
          보세요.
        </p>

        <ol className="fileOrder">
          <li>
            <code>src/features/todo-state/todoStore.js</code>
          </li>
          <li>
            <code>src/features/todo-state/TodoExercise.jsx</code>
          </li>
        </ol>

        <p className="answerPath">
          직접 구현한 뒤 <code>src/features/todo-state/answers/</code>의 같은
          파일과 비교하세요.
        </p>
      </header>

      <main>
        <TodoExercise />
      </main>
    </div>
  );
}

export default App;
