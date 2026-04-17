function HomePage() {
  return (
    <div className="page">
      <h1>React 기초 실습</h1>
      <p className="page-description">
        각 챕터를 학습한 후, 해당 실습 페이지에서 배운 내용을 직접 코드로 작성해보세요.
      </p>
      <p className="page-description">
        코드 안에 있는 <code>TODO:</code> 주석을 따라 문제를 풀어보세요.
      </p>

      <div className="practice-list">
        <div className="practice-card">
          <h3>실습 1: JSX & Fragment</h3>
          <p>챕터 1, 2 학습 후</p>
        </div>
        <div className="practice-card">
          <h3>실습 2: JSX에서 JavaScript 사용하기</h3>
          <p>챕터 3 학습 후</p>
        </div>
        <div className="practice-card">
          <h3>실습 3: 컴포넌트</h3>
          <p>챕터 4 학습 후</p>
        </div>
        <div className="practice-card">
          <h3>실습 4: Props & children</h3>
          <p>챕터 5, 6 학습 후</p>
        </div>
        <div className="practice-card">
          <h3>실습 5: State & 참조형 State</h3>
          <p>챕터 7, 8 학습 후</p>
        </div>
        <div className="practice-card">
          <h3>실습 6: 컴포넌트 재사용하기</h3>
          <p>챕터 9 학습 후</p>
        </div>
        <div className="practice-card">
          <h3>실습 7: 스타일링</h3>
          <p>챕터 11, 12 학습 후</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
