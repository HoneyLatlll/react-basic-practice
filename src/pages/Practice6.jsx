import { useState } from 'react';

// ─────────────────────────────────────────────
// 실습 6: 컴포넌트 재사용하기
// ─────────────────────────────────────────────
// 지금까지 배운 컴포넌트, Props, children, State를
// 모두 활용해서 재사용 가능한 컴포넌트를 만들어보세요.
// ─────────────────────────────────────────────

function Practice6() {
  return (
    <div className="page">
      <h1>실습 6: 컴포넌트 재사용하기</h1>
      <p className="page-subtitle">챕터 9. 컴포넌트 재사용하기 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 반복 코드를 재사용 컴포넌트로 추출하기
// ─────────────────────────────────────────────
// 아래 Problem1에는 같은 구조가 반복되고 있어요.
// 이걸 하나의 컴포넌트로 추출해서 재사용해보세요!
// ─────────────────────────────────────────────

// TODO 1-1: ProductCard 컴포넌트를 만드세요
// - Props: name, price, description, onSale (구조 분해 할당)
// - onSale의 기본값은 false
// - className="practice-card"인 div 반환
// - h4에 name 표시
// - p에 price를 "₩{price.toLocaleString()}" 형태로 표시
// - p에 description 표시
// - onSale이 true면 "🏷️ 할인 중!" 텍스트 추가 표시


function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: 반복 코드를 컴포넌트로 추출하기</h3>
      <p>아래의 반복되는 코드를 ProductCard 컴포넌트로 바꿔보세요.</p>

      {/* ──── 현재 반복되는 코드 (이걸 ProductCard로 교체하세요!) ──── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* TODO 1-2: 아래 3개의 div를 ProductCard 컴포넌트로 교체하세요 */}
        <div className="practice-card">
          <h4>맥북 프로</h4>
          <p>₩2,490,000</p>
          <p>최신 M4 칩 탑재 노트북</p>
        </div>

        <div className="practice-card">
          <h4>아이패드 에어</h4>
          <p>₩929,000</p>
          <p>가성비 태블릿의 정석</p>
          <p>🏷️ 할인 중!</p>
        </div>

        <div className="practice-card">
          <h4>에어팟 프로</h4>
          <p>₩349,000</p>
          <p>노이즈 캔슬링 이어폰</p>
          <p>🏷️ 할인 중!</p>
        </div>
      </div>

      {/* 기대 결과: 위와 동일한 모양이지만 ProductCard 컴포넌트 3개로 구성 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 배열 데이터 + map으로 자동 렌더링
// ─────────────────────────────────────────────
// 배열 데이터를 map으로 순회하면서
// 컴포넌트를 자동으로 렌더링해보세요.
// 데이터가 몇 개든 코드는 같아요!
// ─────────────────────────────────────────────

// TODO 2-1: MemberCard 컴포넌트를 만드세요
// - Props: name, role, team, isLeader (구조 분해 할당)
// - isLeader의 기본값은 false
// - className="practice-card"인 div 반환
// - h4에 name 표시 (isLeader가 true면 이름 뒤에 " ⭐" 추가)
// - p에 role 표시
// - p에 team 표시


function Problem2() {
  const members = [
    { id: 1, name: '김리더', role: '프로젝트 매니저', team: '기획팀', isLeader: true },
    { id: 2, name: '이개발', role: '프론트엔드 개발자', team: '개발팀', isLeader: false },
    { id: 3, name: '박디자', role: 'UI 디자이너', team: '디자인팀', isLeader: false },
    { id: 4, name: '최백엔', role: '백엔드 개발자', team: '개발팀', isLeader: true },
    { id: 5, name: '정기획', role: '서비스 기획자', team: '기획팀', isLeader: false },
  ];

  return (
    <div className="exercise">
      <h3>문제 2: 배열 데이터 + map으로 자동 렌더링</h3>
      <p>members 배열을 map으로 순회하며 MemberCard를 렌더링하세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* TODO 2-2: members 배열을 map으로 순회하며 MemberCard를 렌더링하세요 */}
        {/* - key에는 member.id를 사용하세요 (index 쓰면 안 돼요!) */}
        {/* - name, role, team, isLeader를 Props로 전달하세요 */}
        {/* HINT: members.map(member => <MemberCard key={member.id} ... />) */}
      </div>

      {/* 기대 결과: 5개의 멤버 카드, 리더는 이름 옆에 ⭐ 표시 */}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 범용 컴포넌트 설계하기
// ─────────────────────────────────────────────
// children, variant, size 등 Props를 조합해서
// 다양하게 활용할 수 있는 범용 컴포넌트를 만들어보세요.
// ─────────────────────────────────────────────

// TODO 3-1: Alert 컴포넌트를 만드세요
// - Props: children, variant, onClose (구조 분해 할당)
// - variant의 기본값은 "info"
// - variant에 따라 배경색이 달라져요:
//   "info"    → backgroundColor: '#e0f2fe' (파란색 계열)
//   "success" → backgroundColor: '#dcfce7' (초록색 계열)
//   "warning" → backgroundColor: '#fef9c3' (노란색 계열)
//   "error"   → backgroundColor: '#fef2f2' (빨간색 계열)
// - HINT: getAlertColor 함수를 만들어서 variant에 따라 색상을 반환하세요!
// - div에 위 배경색 + padding: '16px', borderRadius: '8px' 스타일 적용
// - div 안에 children 표시
// - onClose가 있으면 오른쪽에 "✕" 닫기 버튼 표시
//   (없으면 닫기 버튼 안 보임)

// HINT: 아래 함수를 활용하세요!
function getAlertColor(variant) {
  if (variant === 'success') return '#dcfce7';
  if (variant === 'warning') return '#fef9c3';
  if (variant === 'error') return '#fef2f2';
  return '#e0f2fe';
}

// TODO: Alert 컴포넌트를 여기에 작성하세요


function Problem3() {
  const [alerts, setAlerts] = useState([
    { id: 1, variant: 'info', message: '새로운 업데이트가 있습니다.' },
    { id: 2, variant: 'success', message: '저장이 완료되었습니다!' },
    { id: 3, variant: 'warning', message: '저장 공간이 부족합니다.' },
    { id: 4, variant: 'error', message: '네트워크 오류가 발생했습니다.' },
  ]);

  // TODO 3-2: removeAlert 함수를 완성하세요
  // - id가 일치하지 않는 항목만 남기세요 (filter 사용)
  function removeAlert(id) {
    // 여기에 코드를 작성하세요
  }

  return (
    <div className="exercise">
      <h3>문제 3: 범용 Alert 컴포넌트 만들기</h3>
      <p>Alert 컴포넌트를 만들고, variant에 따라 다른 스타일을 적용해보세요.</p>
      <p>✕ 버튼으로 알림을 닫을 수도 있어요!</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
        {/* TODO 3-3: alerts 배열을 map으로 순회하며 Alert을 렌더링하세요 */}
        {/* - key에 alert.id 사용 */}
        {/* - variant에 alert.variant 전달 */}
        {/* - onClose에 () => removeAlert(alert.id) 전달 */}
        {/* - children으로 alert.message 전달 */}

        {/* 임시 표시 — Alert 컴포넌트 완성 후 아래를 교체하세요 */}
        {alerts.map((alert) => (
          <div key={alert.id} style={{ padding: '16px', background: getAlertColor(alert.variant), borderRadius: '8px' }}>
            {alert.message}
          </div>
        ))}
      </div>

      {alerts.length === 0 && (
        <p style={{ marginTop: '16px', color: 'var(--text)' }}>
          모든 알림을 닫았어요! 🎉
        </p>
      )}

      {/* 기대 결과: */}
      {/* - 4개의 알림이 각각 다른 배경색으로 표시 */}
      {/* - ✕ 버튼을 누르면 해당 알림이 사라짐 */}
      {/* - 모든 알림을 닫으면 축하 메시지 표시 */}
    </div>
  );
}

export default Practice6;
