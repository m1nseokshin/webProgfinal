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

  // TODO 03 정답
  if (name === "" || ageText === "") {
    message = "이름과 나이를 입력하세요.";
  } else if (age < 0 || age > 120 || !Number.isInteger(age)) {
    message = "나이를 다시 확인하세요.";
  // TODO 04 정답
  } else if (age < 18) {
    message = "18세 이상만 입장 가능합니다.";
  } else if (!ticket.checked) {
    message = "사전예약을 확인하세요.";
  } else {
    allowed = true;
    let guide;

    // TODO 05 정답
    switch (zone.value) {
      case "video": guide = "🎬 영상 아트 전시관"; break;
      case "sound": guide = "🎵 사운드 아트 전시관"; break;
      case "vr":    guide = "🥽 VR 체험관"; break;
      default:      guide = "선택한 전시관";
    }

    message = `${name}님, 입장 가능합니다!\n${guide}으로 안내합니다.`;
  }

  // TODO 06 정답
  result.textContent = message;
  result.classList.remove("ok", "no");
  if (allowed) {
    result.classList.add("ok");
  } else {
    result.classList.add("no");
  }
  document.body.style.backgroundColor = themeColor.value;
});
