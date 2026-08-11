export default function PracticeGuide({
  number,
  title,
  description,
  files,
  startState,
  tasks,
  successCriteria,
  answerPaths,
}) {
  const titleId = `practice-${number}-title`;

  return (
    <section className="practiceGuide" aria-labelledby={titleId}>
      <p className="sessionNumber">실습 {number}</p>
      <h2 id={titleId}>{title}</h2>
      <p className="sessionDescription">{description}</p>

      <div className="guideGrid">
        <div className="guideItem">
          <h3>수정할 파일</h3>
          <ol>
            {files.map((file) => (
              <li key={file}>
                <code>{file}</code>
              </li>
            ))}
          </ol>
        </div>

        <div className="guideItem">
          <h3>시작 상태</h3>
          <p>{startState}</p>
        </div>

        <div className="guideItem">
          <h3>이번에 구현할 내용</h3>
          <ol>
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ol>
        </div>

        <div className="guideItem">
          <h3>성공 기준</h3>
          <ul>
            {successCriteria.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="answerPath">
        먼저 직접 구현한 뒤 정답 파일
        {answerPaths.map((path, index) => (
          <span key={path}>
            {index === 0 ? ' ' : ', '}
            <code>{path}</code>
          </span>
        ))}
        을 확인해 비교하세요.
      </p>
    </section>
  );
}
