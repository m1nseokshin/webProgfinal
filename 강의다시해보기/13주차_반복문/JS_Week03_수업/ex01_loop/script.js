// 실습 01 · 반복문 놀이터
const numBox = document.getElementById("numBox");
const danInput = document.getElementById("danInput");
const danBtn = document.getElementById("danBtn");
const danList = document.getElementById("danList");
const starBox = document.getElementById("starBox");

// TODO 1: for문으로 1부터 10까지 숫자 동그라미 만들기


// 구구단 출력 함수
function showDan() {
  const dan = Number(danInput.value);
  danList.innerHTML = "";   // 이전 결과 지우기

  // TODO 2: 입력값이 2~9가 아니면 경고 후 종료 (지난 시간 조건문 복습)


  // TODO 3: for문으로 dan × 1 ~ dan × 9 출력

}

// TODO 4: 버튼 클릭 시 showDan 실행, 처음에도 한 번 실행


// TODO 5: 별 계단 5줄 만들기 ("★".repeat(i)는 ★를 i번 반복한 문자열)

