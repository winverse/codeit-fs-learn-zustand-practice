import PracticeGuide from '@/features/shared/PracticeGuide.jsx';
import TodoExercise from '@/features/zustand-store/TodoExercise.jsx';

export default function ZustandStorePractice() {
  return (
    <div className="sessionContent">
      <PracticeGuide
        number="01"
        title="Zustand store와 action"
        description="기본 store action을 불변 업데이트로 구현하고 컴포넌트를 selector로 연결합니다."
        files={[
          'src/features/zustand-store/todoStore.js',
          'src/features/zustand-store/TodoExercise.jsx',
        ]}
        startState="할 일 3개와 남은 할 일 2개는 보이지만 버튼을 눌러도 상태가 바뀌지 않습니다."
        tasks={[
          'toggleTodo는 map과 객체 전개, clearCompleted는 filter로 구현합니다.',
          '컴포넌트에서 todos와 두 action을 각각 selector로 구독합니다.',
        ]}
        successCriteria={[
          '첫 미완료 항목을 누르면 남은 수가 2개에서 1개로, 다시 누르면 2개로 바뀝니다.',
          '완료 항목 지우기는 완료된 항목만 제거합니다.',
        ]}
        answerPaths={[
          'src/features/zustand-store/answers/todoStore.js',
          'src/features/zustand-store/answers/TodoExercise.jsx',
        ]}
      />
      <TodoExercise />
    </div>
  );
}
