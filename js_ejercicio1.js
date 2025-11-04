// 1  Cambiador de Color de Fondo


"use strict";

const btn = document.getElementById("btn-color");
const label = document.getElementById("color-label");

const randomColor = () =>
  "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");

btn.addEventListener("click", () => {
  const color = randomColor();
  document.body.style.backgroundColor = color;
  label.textContent = color;
});
