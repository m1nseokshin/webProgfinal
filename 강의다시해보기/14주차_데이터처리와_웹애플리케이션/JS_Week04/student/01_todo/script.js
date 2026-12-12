//1. 주요 DOM 요소 선택하기
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

//카운트 영역: <p id="countText">
const countText = document.getElementById("countText");
//진행률 텍스트 영역
const progressText = document.getElementById("progressText");
//진행률 막대(Progress Bar) 영역
const progressFill = document.getElementById("progressFill");

// 3. 기능별 함수 작성하기
function updateProgress() {
  // TODO 01. 전체 할 일과 완료한 할 일의 개수 구하기
  // 전체 할 일의 개수-total
  let total = todoList.children.length;

  // 체크된 체크박스의 개수-done
  const done = todoList.querySelectorALL("input:checked").length;

  // TODO 02. 진행률 계산하기
  // 진행률 초기값 설정
  let percent = 0;
  // 전체 할 일이 1개 이상인 경우 진행률 계산

  if (total > 0) {
    percent = Math.round((done / total) * 100);
  }

  countText.textContent = `${done} / ${total}`;
  progressText.textContent = `${percent}%`;
  // TODO 03. 계산 결과를 화면에 출력하기
  progressFill.style.width = `${percent}%`;
  // 완료 개수와 전체 개수 출력하기
  addBtn.addEventListener("click", function () {
    const text = todoInput.value.trim();
    if (text === "") return;
    addTask(text);
    todoInput.value = "";
  });
  // 진행률을 백분율로 출력
  ______________작성_________________;
  // 진행률에 따라 막대의 너비 변경
  ______________작성_________________;
  const initialTasks = [
    "전시 주제 정하기",
    "작품 사진 고르기",
    "발표 준비하기",
  ];
  for (let i = 0; i < initialTasks.length; i++) {
    addTask(initialTasks[i]);
  }
}

function addTask(text) {
  const li = document.createElement("li");
  const check = document.createElement("input");
  check.type = "checkbox";
  check.setAttribute("aria-label", text + " 완료");
  const label = document.createElement("span");
  label.textContent = text;
  const del = document.createElement("button");
  del.textContent = "삭제";
  li.append(check, label, del);
  todoList.appendChild(li);
  check.addEventListener("change", function () {
    li.classList.toggle("done", check.checked);
    updateProgress();
  });
  del.addEventListener("click", function () {
    li.remove();
    updateProgress();
  });
  updateProgress();
}

addBtn.addEventListener("click", function () {
  const text = todoInput.value.trim();
  if (text === "") return;
  addTask(text);
  todoInput.value = "";
});
// 2. 초기 데이터 정의하기
const initialTasks = ["전시 주제 정하기", "작품 사진 고르기", "발표 준비하기"];
for (let i = 0; i < initialTasks.length; i++) {
  addTask(initialTasks[i]);
}
