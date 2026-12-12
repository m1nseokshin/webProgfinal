const titleInput = document.getElementById("titleInput");
const artistInput = document.getElementById("artistInput");
const yearInput = document.getElementById("yearInput");
const jsonBtn = document.getElementById("jsonBtn");
const objectBtn = document.getElementById("objectBtn");
const jsonResult = document.getElementById("jsonResult");
const objectResult = document.getElementById("objectResult");

const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const weatherBtn = document.getElementById("weatherBtn");
const weatherResult = document.getElementById("weatherResult");

const recBtn = document.getElementById("recBtn");
const recResult = document.getElementById("recResult");

let jsonData = "";

const url = "https://api.open-meteo.com/v1/forecast" +
  "?latitude=35.18&longitude=129.07" +
  "&current=temperature_2m,relative_humidity_2m" +
  "&timezone=Asia%2FSeoul";

const recommendations = [
  "A코스: 미디어아트 홀 → 사운드 룸",
  "B코스: 제너러티브 정원 → AI 북 카페",
  "C코스: VR 체험관 → 야외 빛 설치전"
];

function convertToJSON() {
  // TODO 01 정답
  const artwork = {
    title: titleInput.value,
    artist: artistInput.value,
    year: Number(yearInput.value)
  };
  jsonData = JSON.stringify(artwork);
  jsonResult.textContent = jsonData;
  objectResult.textContent = "복원 버튼을 눌러 보세요.";
}

function convertToObject() {
  if (jsonData === "") return;
  // TODO 02 정답
  const artwork = JSON.parse(jsonData);
  objectResult.textContent = `${artwork.title} / ${artwork.artist} / ${artwork.year}`;
}

// TODO 03~04 정답
async function getWeather() {
  weatherResult.textContent = "날씨 정보를 가져오는 중입니다.";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      weatherResult.textContent = "날씨 정보를 가져오지 못하였습니다.";
      return;
    }
    const data = await response.json();
    temp.textContent = `${data.current.temperature_2m}°C`;
    humidity.textContent = `습도: ${data.current.relative_humidity_2m}%`;
    weatherResult.textContent = "날씨 정보를 가져왔습니다.";
  } catch (error) {
    weatherResult.textContent = "데이터를 가져오지 못하였습니다.";
  }
}

// TODO 05 정답
function pickRecommend() {
  const idx = Math.floor(Math.random() * recommendations.length);
  recResult.textContent = recommendations[idx];
}

// TODO 06 정답
jsonBtn.addEventListener("click", convertToJSON);
objectBtn.addEventListener("click", convertToObject);
weatherBtn.addEventListener("click", getWeather);
recBtn.addEventListener("click", pickRecommend);
