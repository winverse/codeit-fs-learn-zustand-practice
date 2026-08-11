import PracticeGuide from '@/features/shared/PracticeGuide.jsx';
import TodoExercise from '@/features/zustand-shallow/TodoExercise.jsx';

export default function ZustandShallowPractice() {
  return (
    <div className="sessionContent">
      <PracticeGuide
        number="04"
        title="selector 구독 최적화"
        description="완성된 store는 그대로 두고 컴포넌트의 selector 구독 방식만 바꿉니다."
        files={['src/features/zustand-shallow/TodoExercise.jsx']}
        startState="여러 값과 action을 개별 selector로 구독하고 있어 화면과 버튼은 이미 동작합니다."
        tasks={[
          '남은 수는 숫자를 직접 반환하는 primitive selector로 구독합니다.',
          'todos와 두 action은 useShallow로 감싼 객체 selector로 구독합니다.',
        ]}
        successCriteria={[
          '첫 미완료 항목을 누르면 남은 수가 2개에서 1개로, 다시 누르면 2개로 바뀝니다.',
          '완료 항목 지우기는 완료된 항목만 제거합니다.',
          'todos와 두 action이 하나의 useShallow 객체 selector에 모여 있습니다.',
          '새 객체 selector로 인한 반복 업데이트 오류가 발생하지 않습니다.',
        ]}
        answerPaths={['src/features/zustand-shallow/answers/TodoExercise.jsx']}
      />
      <TodoExercise />
    </div>
  );
}
