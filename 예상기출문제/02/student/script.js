const nameInput = document.querySelector("#name");
const ageInput = document.querySelector("#age");
const emailInput = document.querySelector("#email");
const zone = document.querySelector("#zone");
const themeColor = document.querySelector("#themeColor");
const ticket = document.querySelector("#ticket");
const button = document.querySelector("#checkBtn");
const result = document.querySelector("#result");

button.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const ageText = ageInput.value;
  const age = Number(ageText);
  let message;
  let allowed = false;

  // TODO 03: 이름 또는 나이 문자열이 비어 있으면 안내 문구 설정 (Number("") === 0 주의!)
  if (/* 여기에 조건 작성 */) {
    message = "이름과 나이를 입력하세요.";
  } else if (age < 0 || age > 120 || !Number.isInteger(age)) {
    message = "나이를 다시 확인하세요.";
  // TODO 04: 18세 미만 & 사전예약 미완료(!ticket.checked) 조건 분기 작성
  } else if (/* 18세 미만 */) {
    message = "18세 이상만 입장 가능합니다.";
  } else if (/* 예약 미완료 */) {
    message = "사전예약을 확인하세요.";
  } else {
    allowed = true;
    let guide;

    // TODO 05: switch (zone.value)로 전시관 안내 문구 선택 (case마다 break 필수!)
    /* 여기에 작성 */

    message = `${name}님, 입장 가능합니다!\n${guide}으로 안내합니다.`;
  }

  // TODO 06: result 출력, ok/no 클래스 제거 후 조건에 맞게 추가, 선택한 themeColor 배경 적용
  /* 여기에 작성 */
});
