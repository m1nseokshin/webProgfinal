const colorInput = document.getElementById("colorInput");
const saveBtn = document.getElementById("saveBtn");
const delBtn = document.getElementById("delBtn");

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const countText = document.getElementById("countText");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const defaultColor = "#eef2ff";

function updateProgress() {
  // TODO 01: 전체 할 일 개수(total)와 체크된 개수(done) 구하기
  const total = /* 여기에 작성 */;
  const done = /* 여기에 작성 */;

  // TODO 02: total > 0일 때 반올림 백분율 계산 후 텍스트·막대 너비 출력
  let percent = 0;
  /* 여기에 작성 */
}

function addTask(text) {
  const li = document.createElement("li");
  const check = document.createElement("input");
  check.type = "checkbox";
  const label = document.createElement("span");
  label.textContent = text;
  const del = document.createElement("button");
  del.type = "button";
  del.textContent = "삭제";

  li.append(check, label, del);
  todoList.appendChild(li);

  // TODO 03: 체크박스 change 시 done 토글 + updateProgress, 삭제 버튼 click 시 li.remove() + updateProgress
  /* 여기에 작성 */

  updateProgress();
}

addBtn.addEventListener("click", function () {
  const text = todoInput.value.trim();
  if (text === "") return;
  addTask(text);
  todoInput.value = "";
  todoInput.focus();
});

function showColor() {
  // TODO 04: localStorage에서 "studioColor" 불러오고, null이면 defaultColor 적용 후 배경색과 colorInput.value 갱신
  /* 여기에 작성 */
}

// TODO 05: 저장 버튼(setItem)과 초기화 버튼(removeItem) 이벤트 연결
/* 여기에 작성 */

// TODO 06: 초기 할 일 3개 추가 + showColor() 초기 실행
const initialTasks = ["전시 주제 정하기", "작품 사진 고르기", "발표 준비하기"];
/* 여기에 작성 */
