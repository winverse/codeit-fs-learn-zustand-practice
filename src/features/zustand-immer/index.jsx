import PracticeGuide from '@/features/shared/PracticeGuide.jsx';
import TodoExercise from '@/features/zustand-immer/TodoExercise.jsx';

export default function ZustandImmerPractice() {
  return (
    <div className="sessionContent">
      <PracticeGuide
        number="03"
        title="Immer middleware로 action 리팩터링"
        description="Zustand의 Immer middleware를 적용하고 action을 draft 변경 방식으로 바꿉니다."
        files={['src/features/zustand-immer/todoStore.js']}
        startState="map과 filter를 사용한 불변 업데이트와 DevTools action 이름이 이미 동작합니다."
        tasks={[
          'immer middleware를 가져와 createTodoStore에 적용합니다.',
          'toggleTodo를 draft 변경 방식으로 바꿉니다.',
          'clearCompleted도 draft 변경 방식으로 바꾸고 action 이름을 유지합니다.',
          '모듈에 준비된 초기 데이터는 직접 변경하지 않습니다.',
        ]}
        successCriteria={[
          '첫 미완료 항목을 누르면 남은 수가 2개에서 1개로, 다시 누르면 2개로 바뀝니다.',
          '완료 항목 지우기는 완료된 항목만 제거합니다.',
          'Redux DevTools의 두 action 이름이 유지됩니다.',
        ]}
        answerPaths={['src/features/zustand-immer/answers/todoStore.js']}
      />
      <TodoExercise />
    </div>
  );
}
