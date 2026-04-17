import { useState } from 'react';
import './Practice7.css';
import styles from './Practice7.module.css';

// ─────────────────────────────────────────────
// 실습 7: 스타일링
// ─────────────────────────────────────────────
// 인라인 스타일, CSS className, CSS Modules를
// 각각 연습하고 차이점을 체험해보세요.
// ─────────────────────────────────────────────

function Practice7() {
  return (
    <div className="page">
      <h1>실습 7: 스타일링</h1>
      <p className="page-subtitle">챕터 11. 인라인 스타일, 12. CSS 클래스네임 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 인라인 스타일로 동적 스타일링
// ─────────────────────────────────────────────
// 인라인 스타일은 JavaScript 값에 따라
// 스타일이 바뀌는 "동적 스타일"에 어울려요.
// ─────────────────────────────────────────────
function Problem1() {
  const [color, setColor] = useState('#3b82f6');
  const [size, setSize] = useState(16);
  const [progress, setProgress] = useState(40);

  return (
    <div className="exercise">
      <h3>문제 1: 인라인 스타일로 동적 스타일링</h3>

      {/* ── 1-1: 색상 & 크기 조절기 ── */}
      <div style={{ marginTop: '12px' }}>
        <label>색상: </label>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        <label style={{ marginLeft: '16px' }}>크기: {size}px </label>
        <input
          type="range"
          min="12"
          max="48"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
      </div>

      {/* TODO 1-1: 아래 p 태그에 인라인 스타일을 적용하세요 */}
      {/* - color: color state 값 */}
      {/* - fontSize: size state 값 */}
      {/* - fontWeight: 'bold' */}
      {/* - transition: 'all 0.3s' (부드러운 변화) */}
      {/* HINT: style={{ color: color, fontSize: size, ... }} */}
      <p style={{ marginTop: '12px' }}>
        이 텍스트의 색상과 크기가 바뀌어요!
      </p>

      {/* ── 1-2: 진행률 바 ── */}
      <div style={{ marginTop: '24px' }}>
        <label>진행률: {progress}% </label>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
        />
      </div>

      {/* TODO 1-2: 진행률 바를 인라인 스타일로 만드세요 */}
      {/* 바깥 div: height '24px', background '#e5e7eb', borderRadius '12px', overflow 'hidden' */}
      {/* 안쪽 div: height '100%', width `${progress}%`, background color state, */}
      {/*           borderRadius '12px', transition 'width 0.3s' */}
      <div>
        <div></div>
      </div>

      <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text)' }}>
        진행률 바의 너비가 슬라이더에 맞춰 변해요 — 이게 인라인 스타일의 진짜 강점!
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: CSS className으로 스타일링
// ─────────────────────────────────────────────
// CSS 파일(Practice7.css)에 클래스를 정의하고,
// className으로 연결 + 동적 클래스 조합을 연습하세요.
// ─────────────────────────────────────────────

// TODO 2-1: StatusBadge 컴포넌트를 완성하세요
// - Props: status, children (구조 분해 할당)
// - span 태그를 반환하세요
// - className을 템플릿 리터럴로 조합하세요: `badge badge-${status}`
// - span 안에 children 표시
// HINT: Practice7.css에 .badge, .badge-active 등의 클래스가 이미 정의되어 있어요!
function StatusBadge({ status = 'default', children }) {
  return (
    <span>{children}</span>
  );
}

function Problem2() {
  const [selectedVariant, setSelectedVariant] = useState('primary');

  return (
    <div className="exercise">
      <h3>문제 2: CSS className으로 스타일링</h3>

      {/* ── 2-1: StatusBadge 사용하기 ── */}
      <p style={{ marginTop: '8px' }}>StatusBadge에 className을 적용하세요:</p>
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <StatusBadge status="active">활성</StatusBadge>
        <StatusBadge status="inactive">비활성</StatusBadge>
        <StatusBadge status="pending">대기중</StatusBadge>
        <StatusBadge>기본</StatusBadge>
      </div>

      {/* ── 2-2: 동적 클래스 조합 ── */}
      <div style={{ marginTop: '24px' }}>
        <p>버튼 variant를 선택하세요:</p>
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          {['primary', 'secondary', 'danger'].map((v) => (
            <button key={v} onClick={() => setSelectedVariant(v)}>
              {v}
            </button>
          ))}
        </div>

        {/* TODO 2-2: 아래 버튼의 className을 동적으로 조합하세요 */}
        {/* - 기본 클래스: "styled-btn" */}
        {/* - variant에 따라: `styled-btn-${selectedVariant}` 추가 */}
        {/* HINT: className={`styled-btn styled-btn-${selectedVariant}`} */}
        <button style={{ marginTop: '12px' }}>
          현재: {selectedVariant}
        </button>
      </div>

      {/* ── 2-3: 조건부 클래스 ── */}
      <div style={{ marginTop: '24px' }}>
        <p>조건부 클래스를 삼항 연산자로 적용해보세요:</p>
        <TodoItemDemo />
      </div>
    </div>
  );
}

function TodoItemDemo() {
  const [todos, setTodos] = useState([
    { id: 1, text: '인라인 스타일 배우기', done: true },
    { id: 2, text: 'CSS className 배우기', done: false },
    { id: 3, text: 'CSS Modules 배우기', done: false },
  ]);

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  return (
    <div style={{ marginTop: '8px' }}>
      {todos.map((todo) => (
        // TODO 2-3: className에 조건부 클래스를 적용하세요
        // - 기본: "todo-item"
        // - todo.done이 true면: "todo-item todo-done" (삼항 연산자 사용)
        // HINT: className={`todo-item ${todo.done ? 'todo-done' : ''}`}
        <div
          key={todo.id}
          onClick={() => toggleTodo(todo.id)}
          style={{ cursor: 'pointer' }}
        >
          {todo.done ? '✅' : '⬜'} {todo.text}
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: CSS Modules 사용하기
// ─────────────────────────────────────────────
// Practice7.module.css 파일을 활용해서
// CSS Modules 방식으로 스타일링해보세요.
// 클래스명 충돌 걱정 없이 안전하게 스타일을 적용할 수 있어요!
// ─────────────────────────────────────────────
function Problem3() {
  const [isHighlighted, setIsHighlighted] = useState(false);

  return (
    <div className="exercise">
      <h3>문제 3: CSS Modules 사용하기</h3>
      <p>Practice7.module.css에 정의된 스타일을 적용해보세요.</p>

      {/* TODO 3-1: 아래 div에 CSS Modules 클래스를 적용하세요 */}
      {/* - className={styles.card} */}
      {/* HINT: import styles from './Practice7.module.css' 가 파일 상단에 있어요 */}
      <div style={{ marginTop: '12px' }}>
        <h4>CSS Modules 카드</h4>
        <p>이 카드에 styles.card 클래스를 적용해보세요.</p>
      </div>

      {/* TODO 3-2: 버튼에 CSS Modules 클래스를 적용하세요 */}
      {/* - className={styles.moduleBtn} */}
      <button style={{ marginTop: '12px' }}>CSS Modules 버튼</button>

      {/* TODO 3-3: 조건부로 CSS Modules 클래스를 조합해보세요 */}
      {/* - 기본: styles.card */}
      {/* - isHighlighted가 true면: styles.cardHighlighted 추가 */}
      {/* HINT: className={`${styles.card} ${isHighlighted ? styles.cardHighlighted : ''}`} */}
      <div style={{ marginTop: '16px' }}>
        <button onClick={() => setIsHighlighted((prev) => !prev)}>
          하이라이트 {isHighlighted ? 'OFF' : 'ON'}
        </button>
        <div style={{ marginTop: '8px' }}>
          <h4>조건부 CSS Modules</h4>
          <p>하이라이트 버튼을 눌러보세요!</p>
        </div>
      </div>

      <div style={{ marginTop: '16px', padding: '12px', background: 'var(--code-bg)', borderRadius: '8px' }}>
        <p><strong>CSS Modules의 장점:</strong></p>
        <p>브라우저 개발자 도구(F12)에서 클래스명을 확인해보세요.</p>
        <p>.card 대신 .Practice7_card__xxxx 같은 고유한 이름으로 변환되어 있어요!</p>
      </div>
    </div>
  );
}

export default Practice7;
