import { lazy, Suspense, useState } from 'react';
import './App.css';

const sessions = [
  {
    id: 'zustand-store',
    label: 'Zustand store와 action',
    component: lazy(() => import('@/features/zustand-store/index.jsx')),
  },
  {
    id: 'zustand-devtools',
    label: 'DevTools action 추적',
    component: lazy(() => import('@/features/zustand-devtools/index.jsx')),
  },
  {
    id: 'zustand-immer',
    label: 'Immer action 리팩터링',
    component: lazy(() => import('@/features/zustand-immer/index.jsx')),
  },
  {
    id: 'zustand-shallow',
    label: 'selector 구독 최적화',
    component: lazy(() => import('@/features/zustand-shallow/index.jsx')),
  },
];

function App() {
  const [activeSessionId, setActiveSessionId] = useState(sessions[0].id);
  const activeSession = sessions.find(
    (session) => session.id === activeSessionId,
  );
  const ActivePractice = activeSession.component;

  return (
    <div className="appShell">
      <header className="practiceHeader">
        <p className="eyebrow">19. React 웹 페이지 만들기</p>
        <h1>Zustand 단계별 실습</h1>
        <p className="intro">
          강의 순서대로 버튼을 선택하고 각 폴더의 <code>TODO</code>를
          해결합니다. 이전 개념을 다시 작성하지 않고 이번 단계의 상태 관리
          코드에 집중하세요.
        </p>
      </header>

      <div className="workspace">
        <aside className="sessionPanel">
          <h2>실습 선택</h2>
          <nav aria-label="Zustand 단계별 실습">
            {sessions.map((session, index) => (
              <button
                key={session.id}
                className={
                  session.id === activeSessionId
                    ? 'sessionButton active'
                    : 'sessionButton'
                }
                type="button"
                aria-pressed={session.id === activeSessionId}
                data-session-id={session.id}
                onClick={() => setActiveSessionId(session.id)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {session.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="practicePanel">
          <Suspense
            fallback={<p className="loadingMessage">실습 불러오는 중...</p>}
          >
            <ActivePractice />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

export default App;
