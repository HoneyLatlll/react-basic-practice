import React from "react";

export default function BlogHeader() {
  return (
    // <ul>
    //   <li>header 태그 안에 h2로 &quot;My Blog&quot; 표시</li>
    //   <li>nav 태그 안에 a 태그 2개: &quot;홈&quot;, &quot;소개&quot;</li>
    //   <li>export default로 내보내기</li>
    // </ul>
    <header>
      <h2>My Blog</h2>
      <nav>
        <a>홈</a>
        <a>소개</a>
      </nav>
    </header>
  );
}
