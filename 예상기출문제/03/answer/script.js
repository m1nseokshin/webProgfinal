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

// TODO 01 정답
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "라이트모드";
  } else {
    themeBtn.textContent = "다크모드";
  }
});

function render() {
  const keyword = searchInput.value.trim();

  // TODO 02 정답
  artList.innerHTML = "";
  let found = 0;

  // TODO 03 정답
  for (const art of arts) {
    if (art.includes(keyword)) {
      const li = document.createElement("li");
      li.textContent = art;
      artList.appendChild(li);
      found++;
    }
  }

  // TODO 04 정답
  if (found === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "검색 결과가 없습니다.";
    artList.appendChild(li);
  }
  countText.textContent = `전체 ${arts.length}개 중 ${found}개 표시`;
}

// TODO 05 정답
searchInput.addEventListener("input", render);
render();
