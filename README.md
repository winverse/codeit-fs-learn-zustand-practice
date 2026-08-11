# Zustand 상태 관리 종합 실습

19페이지 `Zustand로 구현하는 상태 관리` 장에서 배운 내용을 작은 할 일 앱에
독립적으로 적용하는 실습입니다. 화면과 시작 코드는 이미 준비되어 있으므로
상태 관리 코드만 완성합니다.

## 실행 방법

```bash
npm install
npm run dev
```

처음에는 할 일 3개와 남은 할 일 2개가 보입니다. 버튼은 연결되어 있지만 store의
액션이 비어 있어 목록이 아직 바뀌지 않습니다.

## 수정 파일과 순서

| 순서 | 수정 파일                                  | 할 일                                                                       |
| ---- | ------------------------------------------ | --------------------------------------------------------------------------- |
| 1    | `src/features/todo-state/todoStore.js`     | Immer 액션 두 개를 만들고 DevTools middleware와 action 이름을 연결합니다.   |
| 2    | `src/features/todo-state/TodoExercise.jsx` | 남은 수는 primitive selector로, 여러 값과 액션은 `useShallow`로 구독합니다. |

각 파일의 `TODO`를 위 순서대로 해결합니다. UI 마크업과 스타일은 수정하지 않아도
됩니다.

## 성공 기준

- 처음에는 할 일 3개와 남은 할 일 2개가 표시됩니다.
- `완료하기`를 누르면 해당 항목만 완료되고 남은 수가 1 줄어듭니다.
- 같은 항목의 `완료 취소`를 누르면 미완료로 돌아오고 남은 수가 1 늘어납니다.
- `완료 항목 지우기`를 누르면 완료된 항목만 사라집니다.
- Redux DevTools에서 `todos/toggleTodo`, `todos/clearCompleted` 액션 이름을 확인할 수 있습니다.
- console error와 React key warning이 발생하지 않습니다.

## 정답과 비교하기

먼저 직접 구현한 다음 아래 두 파일과 비교합니다.

1. `src/features/todo-state/answers/todoStore.js`
2. `src/features/todo-state/answers/TodoExercise.jsx`
