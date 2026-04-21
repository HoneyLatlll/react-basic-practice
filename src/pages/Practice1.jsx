function Practice1() {
  return (
    <div className="page">
      <h1>실습 1: JSX & Fragment</h1>
      <p className="page-subtitle">
        챕터 1. JSX, 2. 프래그먼트 (Fragment) 학습 후
      </p>

      <Problem1 />
      <hr style={{ margin: "32px 0" }} />
      <Problem2 />
      <hr style={{ margin: "32px 0" }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: JSX 속성 이름 규칙
// ─────────────────────────────────────────────
// HTML에서는 class, for, onclick 등을 쓰지만
// JSX에서는 camelCase로 바꿔야 해요!
//
// 아래 코드는 동작은 하지만 콘솔에 경고가 뜹니다.
// TODO를 따라 올바른 JSX 속성으로 수정해보세요.
// ─────────────────────────────────────────────
function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: JSX 속성 이름 규칙</h3>
      <p>브라우저 콘솔(F12)을 열어 경고 메시지를 확인해보세요!</p>

      {/* TODO 1-1: class를 JSX에 맞는 속성명으로 바꿔보세요 */}
      <p className="highlight">이 텍스트에 스타일을 적용하고 싶어요</p>

      {/* TODO 1-2: for를 JSX에 맞는 속성명으로 바꿔보세요 */}
      <label htmlFor="username">이름:</label>
      <input type="text" id="username" placeholder="이름을 입력하세요" />

      {/* TODO 1-3: onclick을 JSX 방식(camelCase)으로 수정해보세요 */}
      <button onClick={() => alert("클릭 성공!")}>클릭해보세요</button>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 셀프 클로징 태그 & JSX 작성하기
// ─────────────────────────────────────────────
// JSX에서는 <br>, <img>, <input> 같은 태그도
// 반드시 닫아야 해요! (셀프 클로징: <br />)
//
// 아래 TODO를 따라 JSX 코드를 직접 작성해보세요.
// ─────────────────────────────────────────────
function Problem2() {
  return (
    <div className="exercise">
      <h3>문제 2: 셀프 클로징 태그 작성하기</h3>

      {/* TODO 2-1: 아래에 <br /> 태그를 사용해서 줄바꿈을 추가하세요 */}
      <p>여기 아래에 줄바꿈이 필요해요!</p>
      <br />

      <p>줄바꿈 성공!</p>

      {/* TODO 2-2: 아래에 <img /> 태그를 추가하세요 */}
      <img src="https://placehold.co/200x100" alt="예시 이미지" />
      {/* src는 "https://placehold.co/200x100" 을 사용하고 */}
      {/* alt 속성에 "예시 이미지"를 넣어보세요 */}
      {/* HINT: JSX에서는 <img src="..." alt="..." /> 형태로 닫아야 해요 */}

      {/* TODO 2-3: 아래에 <input /> 태그를 추가하세요 */}
      <input type="text" placeholder="여기에 입력하세요" />
      {/* type은 "text", placeholder는 "여기에 입력하세요"로 설정하세요 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: Fragment 활용하기
// ─────────────────────────────────────────────
// 불필요한 <div>를 Fragment(<> </>)로 교체하고,
// JSX 주석 문법도 연습해보세요.
// ─────────────────────────────────────────────
function Problem3() {
  // TODO 3-1: 아래 return문의 가장 바깥 <div>는
  //           스타일이나 속성 없이 감싸는 용도로만 쓰이고 있어요.
  //           이 <div>를 Fragment(<> </>)로 바꿔보세요!

  return (
    <>
      <div className="exercise">
        <h3>문제 3: Fragment 활용하기</h3>
        <p>바깥의 불필요한 div를 Fragment로 바꿔보세요</p>
      </div>

      <div className="exercise" style={{ marginTop: "16px" }}>
        <h3>JSX 주석 연습</h3>
        {/* TODO 3-2: 아래 텍스트가 화면에 보이지 않도록 JSX 주석으로 감싸보세요 */}
        {/* <p>이 문장을 JSX 주석으로 감싸서 화면에서 숨겨보세요!</p> */}
        <p>위 문장이 안 보이면 성공!</p>
      </div>
    </>
  );
}

export default Practice1;
