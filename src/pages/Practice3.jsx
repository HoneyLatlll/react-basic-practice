// ─────────────────────────────────────────────
// 실습 3: 컴포넌트 (Component)
// ─────────────────────────────────────────────
// 이번 실습에서는 컴포넌트를 만들고, 분리하고,
// 파일로 나눠서 import/export하는 연습을 해요.
// ─────────────────────────────────────────────

// TODO 3-1: 아래 import 주석을 해제하고,
// src/components/practice3/ 폴더에 각 컴포넌트 파일을 직접 만들어보세요!
// (문제 3에서 사용합니다)

import BlogFooter from "../components/practice3/BlogFooter";
import BlogHeader from "../components/practice3/BlogHeader";
// import BlogHeader from "../components/practice3/BlogHeader";
// import BlogFooter from "../components/practice3/BlogFooter";

function Practice3() {
  return (
    <div className="page">
      <h1>실습 3: 컴포넌트</h1>
      <p className="page-subtitle">챕터 4. 컴포넌트 (Component) 학습 후</p>

      <Problem1 />
      <hr style={{ margin: "32px 0" }} />
      <Problem2 />
      <hr style={{ margin: "32px 0" }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 컴포넌트 만들어보기
// ─────────────────────────────────────────────
// 아래의 긴 JSX를 역할별 컴포넌트로 분리해보세요.
// 같은 파일 안에서 먼저 연습합니다.
// ─────────────────────────────────────────────

// TODO 1-1: ProfileImage 컴포넌트를 만드세요
// - img 태그를 반환하세요
// - src: "https://placehold.co/80x80"
// - alt: "프로필 이미지"
// - style: {{ borderRadius: '50%' }}
// HINT: 컴포넌트 이름은 반드시 대문자로 시작해야 해요!
function ProfileImage() {
  return (
    <img
      src="https://placehold.co/80x80"
      alt="프로필 이미지"
      style={{ borderRadius: "50%" }}
    />
  );
}

// TODO 1-2: ProfileInfo 컴포넌트를 만드세요
// - h4 태그에 "김리액트" 표시
// - p 태그에 "프론트엔드 개발자 | React 좋아요" 표시
function ProfileInfo() {
  return (
    <>
      <h4>김리액트</h4>
      <p>프론트엔드 개발자 | React 좋아요</p>
    </>
  );
}

function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: 컴포넌트 만들어보기</h3>
      <p>위의 TODO를 따라 ProfileImage, ProfileInfo 컴포넌트를 만들고</p>
      <p>아래에서 사용해보세요.</p>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        {/* TODO 1-3: 위에서 만든 ProfileImage 컴포넌트를 여기에 사용하세요 */}
        <ProfileImage />
        {/* TODO 1-4: 위에서 만든 ProfileInfo 컴포넌트를 여기에 사용하세요 */}
        <ProfileInfo />
      </div>

      {/* 기대 결과: 둥근 프로필 이미지 옆에 이름과 소개가 표시됩니다 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 컴포넌트 재사용의 힘
// ─────────────────────────────────────────────
// 하나의 컴포넌트를 여러 번 사용해서
// 반복되는 UI를 효율적으로 만들어보세요.
// ─────────────────────────────────────────────

// TODO 2-1: FeatureItem 컴포넌트를 만드세요
// - div를 반환하세요
// - div 안에 h4 태그로 "기능 제목" 표시
// - div 안에 p 태그로 "기능에 대한 설명입니다." 표시
// - div에 className="practice-card"를 적용하세요
function FeatureItem() {
  return (
    <div className="practice-card">
      <h4>기능 제목</h4>
      <p>기능에 대한 설명입니다.</p>
    </div>
  );
}

function Problem2() {
  return (
    <div className="exercise">
      <h3>문제 2: 컴포넌트 재사용의 힘</h3>
      <p>FeatureItem 컴포넌트를 만들고 아래에 3번 반복 사용해보세요.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        {/* TODO 2-2: FeatureItem 컴포넌트를 3번 사용하세요 */}
        <FeatureItem />
        <FeatureItem />
        <FeatureItem />
        {/* 같은 컴포넌트를 여러 번 쓸 수 있어요! */}
      </div>

      {/* 기대 결과: 동일한 카드 3개가 나란히 표시됩니다 */}
      {/* (나중에 Props를 배우면 각 카드에 다른 내용을 넣을 수 있어요!) */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 파일로 분리하기 (export / import)
// ─────────────────────────────────────────────
// 컴포넌트를 별도의 파일로 분리하고
// import해서 사용하는 실무 스타일을 연습해보세요.
// ─────────────────────────────────────────────
function Problem3() {
  return (
    <div className="exercise">
      <h3>문제 3: 파일로 분리하기</h3>
      <p>아래 단계를 따라 컴포넌트를 파일로 분리해보세요.</p>

      <div
        style={{
          marginTop: "16px",
          padding: "16px",
          background: "var(--code-bg)",
          borderRadius: "8px",
        }}
      >
        <p>
          <strong>Step 1:</strong> src/components/practice3/ 폴더를 만드세요
        </p>
        <p>
          <strong>Step 2:</strong> BlogHeader.jsx 파일을 만들고 아래 내용의
          컴포넌트를 작성하세요
        </p>
        <ul>
          <li>header 태그 안에 h2로 &quot;My Blog&quot; 표시</li>
          <li>nav 태그 안에 a 태그 2개: &quot;홈&quot;, &quot;소개&quot;</li>
          <li>export default로 내보내기</li>
        </ul>
        <p>
          <strong>Step 3:</strong> BlogFooter.jsx 파일을 만들고 아래 내용의
          컴포넌트를 작성하세요
        </p>
        <ul>
          <li>footer 태그 안에 p로 &quot;&copy; 2025 My Blog&quot; 표시</li>
          <li>export default로 내보내기</li>
        </ul>
        <p>
          <strong>Step 4:</strong> 이 파일(Practice3.jsx) 맨 위의 import 주석을
          해제하세요
        </p>
        <p>
          <strong>Step 5:</strong> 아래 TODO에 컴포넌트를 사용하세요
        </p>
      </div>

      <div
        style={{
          marginTop: "16px",
          border: "2px dashed var(--border)",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        {/* TODO 3-1: BlogHeader 컴포넌트를 여기에 사용하세요 */}
        <BlogHeader />

        <main>
          <p>여기는 블로그 본문 영역입니다.</p>
        </main>

        {/* TODO 3-2: BlogFooter 컴포넌트를 여기에 사용하세요 */}
        <BlogFooter />
      </div>

      {/* 기대 결과: 헤더(My Blog + 네비게이션) → 본문 → 푸터 구조가 완성됩니다 */}
    </div>
  );
}

export default Practice3;
