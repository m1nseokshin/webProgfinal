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
  // TODO 01: artwork 객체 생성 후 JSON.stringify(artwork)로 변환해 jsonData & jsonResult에 출력
  /* 여기에 작성 */
}

function convertToObject() {
  if (jsonData === "") return;
  // TODO 02: JSON.parse(jsonData)로 복원 후 objectResult에 출력
  /* 여기에 작성 */
}

// TODO 03~04: async function getWeather() 완성 (fetch, !response.ok, response.json(), DOM 출력, try-catch)
/* 여기에 작성 */

function pickRecommend() {
  // TODO 05: Math.floor(Math.random() * recommendations.length)로 랜덤 추천 문구 출력
  /* 여기에 작성 */
}

// TODO 06: 4개 버튼에 click 이벤트 연결 (괄호 생략!)
/* 여기에 작성 */
