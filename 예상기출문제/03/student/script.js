const themeBtn = document.getElementById("themeBtn");
const searchInput = document.getElementById("searchInput");
const countText = document.getElementById("countText");
const artList = document.getElementById("artList");

const arts = [
  "미디어아트 포스터",
  "인터랙티브 조명",
  "사운드 설치",
  "제너러티브 아트",
  "모션 그래픽 영상",
  "AI 아트 북"
];

// TODO 01: themeBtn 클릭 시 body에 dark 클래스 토글 + 버튼 글자("라이트모드"/"다크모드") 변경
themeBtn.addEventListener("click", function () {
  /* 여기에 작성 */
});

function render() {
  const keyword = searchInput.value.trim();

  // TODO 02: 이전 검색 목록 비우기
  /* 여기에 작성 */

  let found = 0;

  // TODO 03: for...of와 includes()로 keyword가 포함된 작품만 li로 생성·추가하고 found++
  /* 여기에 작성 */

  // TODO 04: found === 0이면 "검색 결과가 없습니다."(.empty) 추가 + countText 개수 출력
  /* 여기에 작성 */
}

// TODO 05: searchInput에 "input" 이벤트로 render 연결 후, 초기 render() 호출
/* 여기에 작성 */
