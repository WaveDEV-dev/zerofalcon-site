# 제로팔콘 RP 소개 사이트 (1차 초안)

정적 사이트입니다. `index.html`을 브라우저로 열면 바로 보입니다 (빌드 불필요).
GitHub Pages, Netlify, Cloudflare Pages 등에 폴더째 올리면 그대로 배포됩니다.

## 구조
- `index.html` — 뼈대 (내비게이션, 모달)
- `js/content.js` — **모든 문구와 설정 데이터. 내용 수정은 이 파일만**
- `js/app.js` — 렌더링·인터랙션 (개안 단계 전환, 기록 열람 모달, 대사 뽑기, 별 배경, 현재 시각 시계)
- `css/style.css` — 블랙/퍼플 테마. 색은 맨 위 `:root` 변수에서 조정
- `assets/` — 캐릭터 일러스트, 월식 십자가 문양, ZF 로고

## 자주 할 수정
- 유입회 추가 설정: `content.js`의 `extra: []`에 `{ title: "...", body: "..." }` 추가 → '봉인' 자리 대신 카드로 표시
- 삭제된 사건 추가: `archive` 배열에 `{ code, title, summary, body }` 추가 (`## 소제목` 지원, 빈 줄 = 문단)
- 방송 링크: `meta.links`의 `url` 채우면 히어로에 버튼 생성
- 이미지 교체: `assets`의 파일을 같은 이름으로 덮어쓰거나 `content.js`의 `assets` 경로 수정
