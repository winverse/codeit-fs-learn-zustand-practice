import PracticeGuide from '@/features/shared/PracticeGuide.jsx';
import TodoExercise from '@/features/zustand-devtools/TodoExercise.jsx';

export default function ZustandDevtoolsPractice() {
  return (
    <div className="sessionContent">
      <PracticeGuide
        number="02"
        title="DevTools action 추적"
        description="동작하는 기본 store에 DevTools middleware와 식별 가능한 action 이름을 추가합니다."
        files={['src/features/zustand-devtools/todoStore.js']}
        startState="완료 상태 변경과 항목 삭제는 동작하지만 DevTools middleware와 action 이름은 없습니다."
        tasks={[
          'devtools middleware를 가져와 createTodoStore를 감쌉니다.',
          '두 set 호출의 세 번째 인수에 정확한 action 이름을 지정합니다.',
          'store 이름을 todoDevtoolsPracticeStore로 정하고 개발 환경에서만 활성화합니다.',
        ]}
        successCriteria={[
          '첫 미완료 항목을 누르면 남은 수가 2개에서 1개로, 다시 누르면 2개로 바뀝니다.',
          '완료 항목 지우기는 완료된 항목만 제거합니다.',
          'Redux DevTools에 todoDevtoolsPracticeStore와 두 action 이름이 표시됩니다.',
        ]}
        answerPaths={['src/features/zustand-devtools/answers/todoStore.js']}
      />
      <TodoExercise />
    </div>
  );
}
