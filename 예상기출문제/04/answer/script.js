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
  // TODO 01 정답
  const total = todoList.children.length;
  const done = todoList.querySelectorAll("input:checked").length;

  // TODO 02 정답
  let percent = 0;
  if (total > 0) {
    percent = Math.round((done / total) * 100);
  }
  countText.textContent = `${done} / ${total} 완료`;
  progressText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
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

  // TODO 03 정답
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
  todoInput.focus();
});

function showColor() {
  // TODO 04 정답
  let color = localStorage.getItem("studioColor");
  if (color === null) {
    color = defaultColor;
  }
  document.body.style.backgroundColor = color;
  colorInput.value = color;
}

// TODO 05 정답
saveBtn.addEventListener("click", function () {
  localStorage.setItem("studioColor", colorInput.value);
  showColor();
});
delBtn.addEventListener("click", function () {
  localStorage.removeItem("studioColor");
  showColor();
});

// TODO 06 정답
const initialTasks = ["전시 주제 정하기", "작품 사진 고르기", "발표 준비하기"];
for (const task of initialTasks) {
  addTask(task);
}
showColor();
