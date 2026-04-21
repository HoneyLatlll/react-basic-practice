function Practice2() {
  return (
    <div className="page">
      <h1>실습 2: JSX에서 JavaScript 사용하기</h1>
      <p className="page-subtitle">
        챕터 3. JSX에서 JavaScript 사용하기 학습 후
      </p>

      <Problem1 />
      <hr style={{ margin: "32px 0" }} />
      <Problem2 />
      <hr style={{ margin: "32px 0" }} />
      <Problem3 />
      <hr style={{ margin: "32px 0" }} />
      <Problem4 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 변수와 객체를 JSX에 표시하기
// ─────────────────────────────────────────────
// 중괄호 {}를 사용해서 JavaScript 값을
// JSX 안에 표시하는 연습이에요.
// ─────────────────────────────────────────────
function Problem1() {
  const title = "나의 자기소개";
  const user = {
    name: "김코딩",
    age: 25,
    job: "프론트엔드 개발자",
  };

  return (
    <div className="exercise">
      <h3>문제 1: 변수와 객체를 JSX에 표시하기</h3>

      {/* TODO 1-1: 아래 h4 태그 안에 title 변수를 중괄호로 표시하세요 */}
      <h4>제목: {title}</h4>

      {/* TODO 1-2: 아래 p 태그들에 user 객체의 속성을 표시하세요 */}
      {/* HINT: 객체 속성은 점(.) 표기법으로 접근해요 (예: user.name) */}
      <p>이름: {user.name}</p>
      <p>나이: {user.age}</p>
      <p>직업: {user.job}</p>

      {/* 기대 결과: */}
      {/* 이름: 김코딩 */}
      {/* 나이: 25세 */}
      {/* 직업: 프론트엔드 개발자 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 조건에 따라 다르게 표시하기
// ─────────────────────────────────────────────
// 삼항 연산자(조건 ? 참 : 거짓)를 사용해서
// 조건에 따라 다른 내용을 표시해보세요.
// ─────────────────────────────────────────────
function Problem2() {
  const score = 85;
  const isLoggedIn = true;

  return (
    <div className="exercise">
      <h3>문제 2: 조건에 따라 다르게 표시하기</h3>

      {/* TODO 2-1: 삼항 연산자를 사용해서 */}
      {/* isLoggedIn이 true면 "환영합니다!" / false면 "로그인해주세요"를 표시하세요 */}
      <p>{isLoggedIn ? "환영합니다" : "로그인해주세요"}</p>

      {/* TODO 2-2: 삼항 연산자를 사용해서 */}
      {/* score가 80 이상이면 "합격" / 미만이면 "불합격"을 표시하세요 */}
      <p>결과: {score >= 80 ? "합격" : "불합격"}</p>

      {/* 기대 결과 (현재 값 기준): */}
      {/* 환영합니다! */}
      {/* 결과: 합격 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 복잡한 조건은 함수로 분리하기
// ─────────────────────────────────────────────
// 조건이 3개 이상일 때는 삼항 연산자를 중첩하지 말고
// 함수로 분리하는 것이 좋아요!
// ─────────────────────────────────────────────

// TODO 3-1: getGrade 함수를 완성하세요
// score가 90 이상이면 'A'
// score가 80 이상이면 'B'
// score가 70 이상이면 'C'
// 그 외에는 'D'를 반환하세요
function getGrade(score) {
  // 여기에 코드를 작성하세요
  if (score >= 90) {
    return "A";
  }
  if (score >= 80) {
    return "B";
  }
  if (score >= 70) {
    return "C";
  }
  return "D";
}

// TODO 3-2: getGradeEmoji 함수를 완성하세요
// grade가 'A'면 '🎉'
// grade가 'B'면 '👍'
// grade가 'C'면 '💪'
// 그 외에는 '📚'를 반환하세요
function getGradeEmoji(grade) {
  // 여기에 코드를 작성하세요
  switch (grade) {
    case "A":
      return "🎉";
    case "B":
      return "👍";
    case "C":
      return "💪";
    default:
      return "📚";
  }
}

function Problem3() {
  const students = [
    { name: "김철수", score: 95 },
    { name: "이영희", score: 82 },
    { name: "박민수", score: 67 },
    { name: "정수진", score: 73 },
  ];

  return (
    <div className="exercise">
      <h3>문제 3: 복잡한 조건은 함수로 분리하기</h3>

      {/* TODO 3-3: 각 학생의 정보를 표시하세요 */}
      {/* getGrade와 getGradeEmoji 함수를 활용하세요 */}
      {/* HINT: 함수 호출 결과도 중괄호 안에 넣을 수 있어요 */}
      {students.map((student) => (
        <p key={student.name}>
          {student.name}: {student.score}점
          {/* TODO: 여기에 " - 등급: A 🎉" 형태로 등급과 이모지를 추가하세요 */}
          - 등급:{getGrade(student.score)}
          {getGradeEmoji(getGrade(student.score))}
        </p>
      ))}

      {/* 기대 결과: */}
      {/* 김철수: 95점 - 등급: A 🎉 */}
      {/* 이영희: 82점 - 등급: B 👍 */}
      {/* 박민수: 67점 - 등급: D 📚 */}
      {/* 정수진: 73점 - 등급: C 💪 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 4: 배열을 리스트로 렌더링하기
// ─────────────────────────────────────────────
// map을 사용해서 배열을 JSX 리스트로 변환하고,
// filter로 조건에 맞는 항목만 표시해보세요.
// ─────────────────────────────────────────────
function Problem4() {
  const todos = [
    { id: 1, text: "리액트 공부하기", done: true },
    { id: 2, text: "점심 먹기", done: true },
    { id: 3, text: "운동하기", done: false },
    { id: 4, text: "프로젝트 과제", done: false },
    { id: 5, text: "일기 쓰기", done: false },
  ];

  return (
    <div className="exercise">
      <h3>문제 4: 배열을 리스트로 렌더링하기</h3>

      <h4>전체 할 일 목록</h4>
      <ul>
        {/* TODO 4-1: todos 배열을 map으로 순회해서 */}
        {/* 각 항목을 <li> 태그로 표시하세요 */}
        {/* done이 true인 항목은 텍스트 앞에 "✅ "를, false면 "⬜ "를 붙이세요 */}
        {/* HINT: key에는 각 항목의 id를 사용하세요 (index 말고!) */}
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              {todo.done ? "✅ " : "⬜"}
              {todo.text}
            </li>
          );
        })}
      </ul>

      <h4>아직 안 한 일</h4>
      <ul>
        {/* TODO 4-2: filter로 done이 false인 항목만 골라서 표시하세요 */}
        {/* HINT: .filter(...).map(...) 체이닝을 사용하세요 */}
        {todos
          .filter((todo) => todo.done === false)
          .map((todo) => {
            return <li key={todo.id}>⬜{todo.text}</li>;
          })}
      </ul>

      {/* 기대 결과 (전체 할 일 목록): */}
      {/* ✅ 리액트 공부하기 */}
      {/* ✅ 점심 먹기 */}
      {/* ⬜ 운동하기 */}
      {/* ⬜ 프로젝트 과제 */}
      {/* ⬜ 일기 쓰기 */}

      {/* 기대 결과 (아직 안 한 일): */}
      {/* ⬜ 운동하기 */}
      {/* ⬜ 프로젝트 과제 */}
      {/* ⬜ 일기 쓰기 */}
    </div>
  );
}

export default Practice2;
