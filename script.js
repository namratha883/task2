let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");
const circle = document.getElementById("circle");

function format(time){

  let hrs = Math.floor(time / 3600000);
  let mins = Math.floor((time % 3600000) / 60000);
  let secs = Math.floor((time % 60000) / 1000);
  let ms = time % 1000;

  hrs = String(hrs).padStart(2,"0");
  mins = String(mins).padStart(2,"0");
  secs = String(secs).padStart(2,"0");
  ms = String(ms).padStart(3,"0");

  return `${hrs} : ${mins} : ${secs} : ${ms}`;
}

function updateDisplay(){

  display.innerHTML = format(elapsedTime);

  let degree = (elapsedTime / 100) % 360;

  circle.style.background =
  `conic-gradient(#06b6d4 ${degree}deg,#1e293b ${degree}deg)`;
}

/* Start */

function start(){

  if(running) return;

  running = true;

  startTime = Date.now() - elapsedTime;

  timerInterval = setInterval(()=>{

    elapsedTime = Date.now() - startTime;

    updateDisplay();

  },10);
}

/* Pause + Resume */

function pause(){

  if(running){

    clearInterval(timerInterval);

    running = false;

    document.getElementById("pauseBtn").innerHTML =
    "▶ Resume";

  }else{

    running = true;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(()=>{

      elapsedTime = Date.now() - startTime;

      updateDisplay();

    },10);

    document.getElementById("pauseBtn").innerHTML =
    "⏸ Pause";
  }
}

/* Reset */

function reset(){

  running = false;

  clearInterval(timerInterval);

  elapsedTime = 0;

  updateDisplay();

  laps.innerHTML = "";

  circle.style.background =
  `conic-gradient(#06b6d4 0deg,#1e293b 0deg)`;

  document.getElementById("pauseBtn").innerHTML =
  "⏸ Pause";
}

/* Lap */

function lap(){

  if(elapsedTime === 0) return;

  const div = document.createElement("div");

  div.classList.add("lap-item");

  div.innerHTML = `
    <span>Lap ${laps.children.length + 1}</span>
    <span>${format(elapsedTime)}</span>
  `;

  laps.prepend(div);
}

/* Buttons */

document.getElementById("startBtn").onclick = start;

document.getElementById("pauseBtn").onclick = pause;

document.getElementById("resetBtn").onclick = reset;

document.getElementById("lapBtn").onclick = lap;