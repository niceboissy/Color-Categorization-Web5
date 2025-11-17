const URL = "https://teachablemachine.withgoogle.com/models/tx6xhvJbs/";
let model, webcam;

async function init() {
  const modelURL = URL + "model.json";
  const metadataURL = URL + "metadata.json";

  // 모델 불러오기
  model = await tmImage.load(modelURL, metadataURL);

  // 웹캠 설정
  webcam = new tmImage.Webcam(224, 224, true); // width, height, flip
  await webcam.setup();
  await webcam.play();

  // 웹캠 캔버스를 화면에 추가
  document.getElementById("webcam").appendChild(webcam.canvas);

  // 예측 시작
  window.requestAnimationFrame(predict);
}

async function predict() {
  const prediction = await model.predict(webcam.canvas);
  let resultText = "";

  prediction.forEach(p => {
    resultText += `${p.className}: ${p.probability.toFixed(2)}<br>`;
  });

  document.getElementById("result").innerHTML = resultText;

  // 반복 실행 (실시간 분석)
  window.requestAnimationFrame(predict);
}