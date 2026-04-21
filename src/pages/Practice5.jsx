import { useState } from "react";

// ─────────────────────────────────────────────
// 실습 5: State
// ─────────────────────────────────────────────
// useState로 변하는 값을 관리하고,
// 화면이 자동으로 업데이트되는 것을 체험해보세요.
// ─────────────────────────────────────────────

function Practice5() {
  return (
    <div className="page">
      <h1>실습 5: State & 참조형 State</h1>
      <p className="page-subtitle">챕터 7. State, 8. 참조형 State 학습 후</p>

      <Problem1 />
      <hr style={{ margin: "32px 0" }} />
      <Problem2 />
      <hr style={{ margin: "32px 0" }} />
      <Problem3 />
      <hr style={{ margin: "32px 0" }} />
      <Problem4 />
      <hr style={{ margin: "32px 0" }} />
      <Problem5 />
      <hr style={{ margin: "32px 0" }} />
      <Problem6 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 카운터 만들기
// ─────────────────────────────────────────────
// useState의 기본 사용법을 익히고,
// 버튼 클릭으로 값을 변경해보세요.
// ─────────────────────────────────────────────
function Problem1() {
  // TODO 1-1: useState를 사용해서 count state를 만드세요
  // - 초기값은 0
  // - 값 이름: count, 변경 함수: setCount
  // HINT: const [count, setCount] = useState(0);
  const [count, setCount] = useState(0);

  return (
    <div className="exercise">
      <h3>문제 1: 카운터 만들기</h3>

      {/* TODO 1-2: 아래에 count 값을 표시하세요 */}
      <p style={{ fontSize: "32px", fontWeight: "bold" }}>{count}</p>

      <div style={{ display: "flex", gap: "8px" }}>
        {/* TODO 1-3: 각 버튼의 onClick에 setCount를 사용해서 */}
        {/* count 값을 변경하는 함수를 연결하세요 */}
        <button onClick={() => setCount((prev) => prev - 1)}>-1</button>
        <button onClick={() => setCount(0)}>초기화</button>
        <button onClick={() => setCount((prev) => prev + 1)}>+1</button>
      </div>

      {/* 기대 결과: +1 누르면 1, 2, 3... / -1 누르면 감소 / 초기화 누르면 0 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 토글 버튼 만들기
// ─────────────────────────────────────────────
// true/false를 번갈아 바꾸는 토글 패턴을 연습하고,
// 조건에 따라 다른 UI를 보여주세요.
// ─────────────────────────────────────────────
function Problem2() {
  // TODO 2-1: isVisible이라는 state를 만드세요 (초기값: false)
  const [isVisible, setIsVisible] = useState(false);

  // TODO 2-2: isDarkMode라는 state를 만드세요 (초기값: false)
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className="exercise">
      <h3>문제 2: 토글 버튼 만들기</h3>

      {/* TODO 2-3: 버튼 클릭 시 isVisible을 반대로 토글하세요 */}
      {/* HINT: setIsVisible(prev => !prev) */}
      <button onClick={() => setIsVisible((prev) => !prev)}>
        {isVisible ? "내용숨기기" : "내용보기"}
      </button>

      {/* TODO 2-4: isVisible이 true일 때만 아래 div를 보여주세요 */}
      {/* HINT: 삼항 연산자 또는 && 연산자를 사용하세요 */}
      {isVisible ? (
        <div
          style={{
            marginTop: "12px",
            padding: "16px",
            background: "var(--code-bg)",
            borderRadius: "8px",
          }}
        >
          <p>짠! 숨겨진 내용이 보여요!</p>
          <p>토글 버튼으로 보이기/숨기기를 할 수 있어요.</p>
        </div>
      ) : null}
      <div style={{ marginTop: "16px" }}>
        {/* TODO 2-5: 버튼 클릭 시 isDarkMode를 토글하세요 */}
        {/* 버튼 텍스트도 isDarkMode에 따라 변경하세요 */}
        <button onClick={() => setIsDarkMode((prev) => !prev)}>
          {isDarkMode ? "다크 모드 OFF" : "다크 모드 ON"}
        </button>

        {/* TODO 2-6: isDarkMode 값에 따라 아래 div 스타일을 변경하세요 */}
        {/* isDarkMode가 true면: background '#1a1a2e', color 'white' */}
        {/* isDarkMode가 false면: background 'white', color 'black' */}

        <div
          style={{
            marginTop: "8px",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            backgroundColor: isDarkMode ? "#1a1a2e" : "white",
            color: isDarkMode ? "white" : "black",
          }}
        >
          <p>이 영역의 스타일이 바뀌어요!</p>
        </div>
      </div>

      {/* 기대 결과: */}
      {/* - 보기/숨기기 버튼으로 내용 토글 */}
      {/* - 다크 모드 버튼으로 스타일 토글 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 입력 폼 만들기
// ─────────────────────────────────────────────
// input과 state를 연결하는 패턴을 연습해보세요.
// 이 패턴은 앞으로 정말 많이 사용하게 돼요!
// ─────────────────────────────────────────────
function Problem3() {
  // TODO 3-1: nickname이라는 state를 만드세요 (초기값: '')
  const [nickname, setNickName] = useState("");

  // TODO 3-2: message라는 state를 만드세요 (초기값: '')
  const [message, setMessage] = useState("");
  return (
    <div className="exercise">
      <h3>문제 3: 입력 폼 만들기</h3>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "12px",
        }}
      >
        <div>
          <label>닉네임: </label>
          {/* TODO 3-3: input의 value에 nickname state를 연결하고 */}
          {/* onChange에서 setNickname으로 입력값을 업데이트하세요 */}
          {/* HINT: onChange={(e) => setNickname(e.target.value)} */}
          <input
            value={nickname}
            onChange={(e) => {
              // console.log("e.target::", e.target);
              setNickName(e.target.value);
            }}
            type="text"
            placeholder="닉네임을 입력하세요"
          />
        </div>

        <div>
          <label>메시지: </label>
          {/* TODO 3-4: textarea도 같은 방식으로 message state와 연결하세요 */}
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="메시지를 입력하세요"
            rows={3}
            style={{ width: "100%" }}
          />
        </div>

        {/* TODO 3-5: 아래에 입력한 내용을 실시간으로 미리보기 해보세요 */}
        <div
          style={{
            padding: "16px",
            background: "var(--code-bg)",
            borderRadius: "8px",
          }}
        >
          <h4>미리보기</h4>
          <p>
            <strong>
              닉네임:{nickname ? nickname : "닉네임을 입력하세요"}
            </strong>{" "}
          </p>
          <p>
            <strong>
              메시지:{message ? message : "메세지를 입력하세요"}
            </strong>{" "}
          </p>
          {/* TODO 3-6: nickname이 비어있을 때 "닉네임을 입력해주세요" 표시 */}
          {/* HINT: nickname ? nickname : '닉네임을 입력해주세요' */}
        </div>
      </div>

      {/* 기대 결과: input에 타이핑하면 미리보기에 실시간으로 반영 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 4: 함수형 업데이트 이해하기
// ─────────────────────────────────────────────
// 직접 값 전달과 함수형 업데이트의 차이를
// 직접 실험해서 확인해보세요.
// ─────────────────────────────────────────────
function Problem4() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // TODO 4-1: handleDirectUpdate 함수를 완성하세요
  // setCountA(countA + 1)을 3번 연속 호출하세요
  // 실행 후 결과가 어떻게 되는지 확인해보세요!
  function handleDirectUpdate() {
    // 여기에 setCountA(countA + 1)을 3번 작성하세요
    setCountA(countA + 1);
    setCountA(countA + 1);
    setCountA(countA + 1);
  }

  // TODO 4-2: handleFunctionalUpdate 함수를 완성하세요
  // setCountB(prev => prev + 1)을 3번 연속 호출하세요
  // 직접 값 전달과 결과가 어떻게 다른지 비교해보세요!
  function handleFunctionalUpdate() {
    // 여기에 setCountB(prev => prev + 1)을 3번 작성하세요
    setCountB((prev) => prev + 1);
    setCountB((prev) => prev + 1);
    setCountB((prev) => prev + 1);
  }

  return (
    <div className="exercise">
      <h3>문제 4: 함수형 업데이트 이해하기</h3>
      <p>두 버튼을 각각 클릭해서 차이를 비교해보세요!</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        <div className="practice-card">
          <h4>직접 값 전달</h4>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{countA}</p>
          <button onClick={handleDirectUpdate}>+3 시도 (직접 값)</button>
          <p
            style={{ fontSize: "12px", color: "var(--text)", marginTop: "8px" }}
          >
            setCountA(countA + 1) x 3
          </p>
        </div>

        <div className="practice-card">
          <h4>함수형 업데이트</h4>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{countB}</p>
          <button onClick={handleFunctionalUpdate}>+3 시도 (함수형)</button>
          <p
            style={{ fontSize: "12px", color: "var(--text)", marginTop: "8px" }}
          >
            setCountB(prev =&gt; prev + 1) x 3
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "16px",
          padding: "12px",
          background: "var(--code-bg)",
          borderRadius: "8px",
        }}
      >
        <p>
          <strong>예상해보세요:</strong> 각 버튼을 누르면 숫자가 얼마씩
          증가할까요?
        </p>
        <p>
          직접 값 전달: 한 번에 ___ 증가 / 함수형 업데이트: 한 번에 ___ 증가
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 5: 객체 State 다루기 (불변성)
// ─────────────────────────────────────────────
// 객체 State를 수정할 때는 반드시 새 객체를 만들어야 해요!
// 기존 객체를 직접 수정하면 React가 변화를 감지 못해요.
// 핵심 패턴: { ...기존객체, 바꿀속성: 새값 }
// ─────────────────────────────────────────────
function Problem5() {
  const [profile, setProfile] = useState({
    name: "김코딩",
    age: 25,
    job: "학생",
  });

  return (
    <div className="exercise">
      <h3>문제 5: 객체 State 다루기</h3>

      <div className="practice-card" style={{ marginTop: "12px" }}>
        <p>
          <strong>이름:</strong> {profile.name}
        </p>
        <p>
          <strong>나이:</strong> {profile.age}세
        </p>
        <p>
          <strong>직업:</strong> {profile.job}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          marginTop: "16px",
        }}
      >
        {/* TODO 5-1: 버튼 클릭 시 name을 "박리액트"로 변경하세요 */}
        {/* HINT: setProfile({ ...profile, name: '박리액트' }) */}
        {/* 주의: setProfile({ name: '박리액트' }) 하면 age, job이 사라져요! */}
        <button onClick={() => setProfile({ ...profile, name: "박리액트" })}>
          이름 변경 (박리액트)
        </button>

        {/* TODO 5-2: 버튼 클릭 시 age를 1 증가시키세요 */}
        {/* HINT: spread로 복사 후 age만 덮어쓰기 */}
        <button
          onClick={() => setProfile({ ...profile, age: profile.age + 1 })}
        >
          나이 +1
        </button>

        <button
          onClick={() => setProfile({ ...profile, age: profile.age - 1 })}
        >
          나이 -1
        </button>

        {/* TODO 5-3: 버튼 클릭 시 job을 "개발자"로 변경하세요 */}
        <button onClick={() => setProfile({ ...profile, job: "개발자" })}>
          취업 성공! (개발자)
        </button>
      </div>

      {/* 기대 결과: 각 버튼을 누르면 해당 속성만 바뀌고 나머지는 유지 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 6: 배열 State 다루기 (추가/삭제/수정)
// ─────────────────────────────────────────────
// 배열 State의 3대 패턴을 연습해보세요.
// ➕ 추가: [...arr, 새항목]
// ➖ 삭제: arr.filter(조건)
// ✏️ 수정: arr.map(...) + 조건 분기
// ─────────────────────────────────────────────
function Problem6() {
  const [todos, setTodos] = useState([
    { id: 1, text: "리액트 공부하기", done: false },
    { id: 2, text: "점심 먹기", done: true },
    { id: 3, text: "운동하기", done: false },
  ]);
  const [inputValue, setInputValue] = useState("");
  // const [nextId, setNextId] = useState(4);

  // TODO 6-1: addTodo 함수를 완성하세요
  // - inputValue가 빈 문자열이면 return (아무것도 안 함)
  // - todos 배열에 새 항목 추가: { id: nextId, text: inputValue, done: false }
  // - nextId를 1 증가시키세요
  // - inputValue를 빈 문자열로 초기화하세요
  // HINT: setTodos([...todos, 새항목]) — push 쓰면 안 돼요!
  function addTodo(newText) {
    // 여기에 코드를 작성하세요
    // if (!inputValue) return;
    // setTodos([...todos, { id: nextId, text: inputValue, done: false }]);
    // setNextId(nextId + 1);
    // setInputValue("");
    const newTodo = { id: Date.now(), text: newText, done: false };
    setTodos([...todos, newTodo]);
    setInputValue("");
  }

  // TODO 6-2: deleteTodo 함수를 완성하세요
  // - id가 일치하지 않는 항목만 남기세요
  // HINT: setTodos(todos.filter(todo => todo.id !== id))
  function deleteTodo(id) {
    // 여기에 코드를 작성하세요
    // setTodos(
    //   todos.filter((todo) => {
    //     return todo.id !== id;
    //   }),
    // );
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  // TODO 6-3: toggleTodo 함수를 완성하세요
  // - id가 일치하는 항목의 done을 반대로 바꾸세요
  // - 나머지 항목은 그대로 두세요
  // HINT: setTodos(todos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo))
  function toggleTodo(id) {
    // 여기에 코드를 작성하세요
    // setTodos(
    //   todos.map((todo) =>
    //     todo.id === id ? { ...todo, done: !todo.done } : todo,
    //   ),
    // );
    setTodos(
      todos.map((pretodo) => {
        return pretodo.id === id
          ? { ...pretodo, done: !pretodo.done }
          : pretodo;
      }),
    );
  }

  return (
    <div className="exercise">
      <h3>문제 6: 배열 State 다루기 (Todo 리스트)</h3>

      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="할 일을 입력하세요"
          style={{ flex: 1 }}
        />
        {/* TODO 6-4: 버튼 클릭 시 addTodo를 호출하세요 */}
        <button onClick={() => addTodo(inputValue)}>추가</button>
      </div>

      <div style={{ marginTop: "12px" }}>
        {todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {/* TODO 6-5: 체크박스 클릭 시 toggleTodo(todo.id)를 호출하세요 */}
            <input
              type="checkbox"
              onChange={() => toggleTodo(todo.id)}
              checked={todo.done}
              readOnly
            />

            <span
              style={{
                flex: 1,
                textDecoration: todo.done ? "line-through" : "none",
                color: todo.done ? "var(--text)" : "var(--text-h)",
              }}
            >
              {todo.text}
            </span>

            {/* TODO 6-6: 삭제 버튼 클릭 시 deleteTodo(todo.id)를 호출하세요 */}
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ fontSize: "12px" }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "12px", fontSize: "14px", color: "var(--text)" }}>
        총 {todos.length}개 | 완료 {todos.filter((t) => t.done).length}개
      </p>

      {/* 기대 결과: */}
      {/* - 입력 후 추가 버튼으로 새 할 일 추가 */}
      {/* - 체크박스로 완료/미완료 토글 (취소선 표시) */}
      {/* - 삭제 버튼으로 항목 삭제 */}
    </div>
  );
}

export default Practice5;
