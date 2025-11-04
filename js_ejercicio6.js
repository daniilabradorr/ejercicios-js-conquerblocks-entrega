//6 Temporizador con Inicio, Pausa y Reinicio

"use strict";

const display = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

let intervalId = null;
let elapsed = 0; //segundos

const pad = (n) => String(n).padStart(2, "0");
const format = (s) => {
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
};

const render = () => (display.textContent = format(elapsed));

startBtn.addEventListener("click", () => {
  if (intervalId !== null) return; // ya está corriendo
  intervalId = setInterval(() => {
    elapsed++;
    render();
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  elapsed = 0;
  render();
});

render();
