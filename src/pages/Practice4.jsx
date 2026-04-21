// ─────────────────────────────────────────────
// 실습 4: Props & children
// ─────────────────────────────────────────────
// 부모가 자식에게 데이터를 전달하는 Props와
// 태그 사이의 내용을 전달하는 children을 연습해요.
// ─────────────────────────────────────────────

function Practice4() {
  return (
    <div className="page">
      <h1>실습 4: Props & children</h1>
      <p className="page-subtitle">챕터 5. Props, 6. children 학습 후</p>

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
// 문제 1: Props로 데이터 전달하기
// ─────────────────────────────────────────────
// 컴포넌트에 Props를 전달하고,
// 구조 분해 할당으로 받아 사용하는 연습이에요.
// ─────────────────────────────────────────────

// TODO 1-1: UserCard 컴포넌트를 완성하세요
// - Props로 name, age, job을 받으세요 (구조 분해 할당 사용!)
// - h4 태그에 name 표시
// - p 태그에 "나이: {age}세" 표시
// - p 태그에 "직업: {job}" 표시
// - className="practice-card"인 div로 감싸세요
// HINT: function UserCard({ name, age, job }) 형태로 받으세요
function UserCard({ name, age, job }) {
  return (
    <div className="practice-card">
      <h4>{name}</h4>
      <p>나이: {age}</p>
      <p>직업: {job}</p>
    </div>
  );
}

function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: Props로 데이터 전달하기</h3>
      <p>UserCard 컴포넌트를 수정하고, 아래에서 Props를 전달해보세요.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        {/* TODO 1-2: 각 UserCard에 name, age, job Props를 전달하세요 */}
        {/* 문자열은 따옴표, 숫자는 중괄호로 전달해요! */}
        <UserCard name="김철수" age="28세" job="개발자" />
        <UserCard name="김철수" age="28세" job="개발자" />
        <UserCard name="김철수" age="28세" job="개발자" />
      </div>

      {/* 기대 결과: */}
      {/* 카드1: 김철수, 28세, 개발자 */}
      {/* 카드2: 이영희, 25세, 디자이너 */}
      {/* 카드3: 박민수, 30세, 기획자 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: Props 기본값 설정하기
// ─────────────────────────────────────────────
// Props가 전달되지 않았을 때 사용할
// 기본값(default value)을 설정하는 연습이에요.
// ─────────────────────────────────────────────

// TODO 2-1: Badge 컴포넌트를 완성하세요
// - Props로 label과 color를 받으세요 (구조 분해 할당)
// - label의 기본값은 "기본"
// - color의 기본값은 "gray"
// - span 태그를 반환하고, style에 아래 스타일을 적용하세요:
//   { backgroundColor: color, color: 'white', padding: '4px 12px',
//     borderRadius: '12px', fontSize: '14px' }
// - span 안에 label을 표시하세요
// HINT: function Badge({ label = '기본', color = 'gray' }) 형태!
function Badge({ label = "기본", color = "gray" }) {
  return (
    <span
      style={{
        backgroundColor: color,
        color: "white",
        padding: "4px 12px",
        borderRadius: "12px",
        fontSize: "14px",
      }}
    >
      {label}뱃지
    </span>
  );
}

function Problem2() {
  return (
    <div className="exercise">
      <h3>문제 2: Props 기본값 설정하기</h3>
      <p>Badge 컴포넌트를 수정하고, 다양한 방식으로 사용해보세요.</p>

      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "16px",
          flexWrap: "wrap",
        }}
      >
        {/* TODO 2-2: 아래 Badge들에 Props를 전달하세요 */}
        {/* 첫 번째: Props 없이 (기본값 확인) */}
        <Badge />
        {/* 두 번째: label만 "신규" 전달 (color는 기본값) */}
        <Badge label="신규" />
        {/* 세 번째: label="인기", color="tomato" */}
        <Badge label="인기" color="tomato" />
        {/* 네 번째: label="할인", color="green" */}
        <Badge label="할인" color="green" />
      </div>

      {/* 기대 결과: 회색 "기본" / 회색 "신규" / 빨간 "인기" / 초록 "할인" 뱃지 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: children 사용하기
// ─────────────────────────────────────────────
// 컴포넌트 태그 사이에 내용을 넣고,
// children으로 받아서 표시하는 연습이에요.
// ─────────────────────────────────────────────

// TODO 3-1: Card 컴포넌트를 완성하세요
// - Props로 children을 받으세요 (구조 분해 할당)
// - className="practice-card"인 div 안에 children을 표시하세요
// HINT: children은 특별한 이름의 Props예요!
function Card({ children }) {
  return (
    <div className="practice-card">
      {/* TODO: 여기에 children을 표시하세요 */}
      {children}
    </div>
  );
}

// TODO 3-2: Button 컴포넌트를 완성하세요
// - Props로 children과 onClick을 받으세요
// - children의 기본값은 "버튼"
// - button 태그를 반환하고, onClick을 연결하세요
// - button 안에 children을 표시하세요
function Button({ children = "버튼", onClick }) {
  return <button onClick={onClick}>{children}</button>;
}

function Problem3() {
  return (
    <div className="exercise">
      <h3>문제 3: children 사용하기</h3>
      <p>Card와 Button 컴포넌트를 수정하고, children을 전달해보세요.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        {/* TODO 3-3: Card 태그 사이에 다양한 내용을 넣어보세요 */}
        <Card>
          {/* 여기에 h4로 "카드 제목", p로 "카드 내용입니다" 넣기 */}
          <h4>카드 제목</h4>
          <p>카드 내용입니다</p>
        </Card>

        <Card>
          <p>아 몰라몰라</p>
          {/* 여기에 자유롭게 내용 넣기 (이모지, 텍스트 등) */}
        </Card>
      </div>

      <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
        {/* TODO 3-4: Button 태그 사이에 텍스트를 넣어보세요 */}
        <Button onClick={() => alert("저장!")}>저장하기</Button>
        <Button onClick={() => alert("삭제!")}>삭제하기</Button>
        <Button />
      </div>

      {/* 기대 결과: 2개의 카드 + 3개의 버튼 (저장하기, 삭제하기, 버튼) */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 4: Props + children 조합하기
// ─────────────────────────────────────────────
// Props와 children을 함께 사용해서
// 유연한 컴포넌트를 만들어보세요.
// ─────────────────────────────────────────────

// TODO 4-1: Panel 컴포넌트를 완성하세요
// - Props로 title과 children을 받으세요
// - 아래 구조를 반환하세요:
//   <div className="practice-card">
//     <h4>{title}</h4>
//     <div>{children}</div>
//   </div>
function Panel({ title, children }) {
  return (
    <div className="practice-card">
      <h4>{title}</h4>
      <div>{children}</div>
    </div>
  );
}

function Problem4() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div className="exercise">
      <h3>문제 4: Props + children 조합하기</h3>
      <p>
        Panel 컴포넌트를 수정하고, title(Props)과 children을 함께 사용해보세요.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        {/* TODO 4-2: Panel에 title Props를 전달하고 */}
        {/* 태그 사이에 자유로운 children 내용을 넣어보세요 */}
        <Panel title="자기소개">
          {/* title="자기소개"를 전달하고 */}
          {/* 여기에 p 태그로 자기소개 내용 넣기 */}
          <p>아아아아아아아ㅁㄴ아건ㅇ거</p>
        </Panel>

        <Panel title="기술 스택">
          {/* title="기술 스택"을 전달하고 */}
          {/* 여기에 skills 배열을 map으로 순회해서 표시하기 */}
          {/* HINT: skills.map(skill => <span key={skill}>{skill} </span>) */}
          {skills.map((skill) => {
            return <span key={skill}>{skill} </span>;
          })}
        </Panel>
      </div>

      {/* 기대 결과: */}
      {/* 패널1: 제목 "자기소개" + 자기소개 내용 */}
      {/* 패널2: 제목 "기술 스택" + HTML CSS JavaScript React */}
    </div>
  );
}

export default Practice4;
