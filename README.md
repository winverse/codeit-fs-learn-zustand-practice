# Zustand 단계별 실습

`19. React 웹 페이지 만들기` 과정의 `Zustand로 구현하는 상태 관리` 장에
연결된 문제 해결 실습입니다. 한 번 clone한 뒤 화면 왼쪽의 버튼을 강의 순서대로
선택하고 각 폴더의 `TODO`를 해결합니다.

## 실행 방법

```bash
npm install
npm run dev
```

## 단계별 실습

| 순서 | 선택할 버튼              | 수정 파일과 순서                                                                                 | 시작 상태                                                        | 구현 내용                                                                               | 성공 기준                                                                              | 정답 경로                                                                                                        |
| ---- | ------------------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1    | `Zustand store와 action` | 1. `src/features/zustand-store/todoStore.js`<br>2. `src/features/zustand-store/TodoExercise.jsx` | 할 일은 보이지만 버튼을 눌러도 상태가 바뀌지 않습니다.           | `map()`·객체 전개와 `filter()`로 action을 만들고 컴포넌트를 개별 selector로 연결합니다. | 첫 미완료 항목을 누르면 남은 수가 `2 → 1 → 2`로 바뀌고 완료 항목만 지워집니다.         | 1. `src/features/zustand-store/answers/todoStore.js`<br>2. `src/features/zustand-store/answers/TodoExercise.jsx` |
| 2    | `DevTools action 추적`   | `src/features/zustand-devtools/todoStore.js`                                                     | 기본 action은 동작하지만 DevTools 연결과 action 이름이 없습니다. | `devtools`와 정확한 store·action 이름을 연결합니다.                                     | 같은 todo 동작을 직접 확인하고 Redux DevTools에서 store와 두 action 이름을 확인합니다. | `src/features/zustand-devtools/answers/todoStore.js`                                                             |
| 3    | `Immer action 리팩터링`  | `src/features/zustand-immer/todoStore.js`                                                        | 불변 action과 DevTools 연결이 동작합니다.                        | 두 action을 `produce`의 draft 변경 방식으로 바꿉니다.                                   | 같은 todo 동작과 DevTools action 이름이 유지됩니다.                                    | `src/features/zustand-immer/answers/todoStore.js`                                                                |
| 4    | `selector 구독 최적화`   | `src/features/zustand-shallow/TodoExercise.jsx`                                                  | 개별 selector로 화면과 버튼이 동작합니다.                        | 숫자 selector와 `useShallow` 객체 selector로 구독을 나눕니다.                           | 같은 todo 동작을 유지하고 반복 업데이트 오류가 발생하지 않습니다.                      | `src/features/zustand-shallow/answers/TodoExercise.jsx`                                                          |

각 실습은 이번 단계에 필요한 코드만 수정합니다. 뒤 단계의 시작 코드에는 앞에서
배운 구현이 준비되어 있으므로 다른 feature 폴더를 복사하거나 수정하지 않습니다.

## 공통 확인

- 처음에는 할 일 3개와 남은 할 일 2개가 표시됩니다.
- 첫 번째 미완료 항목을 완료하면 남은 수가 2개에서 1개로 줄고, 다시 취소하면
  2개로 돌아옵니다.
- `완료 항목 지우기`를 누르면 완료된 항목만 사라집니다.
- 예기치 않은 console error와 React key warning이 발생하지 않습니다.
