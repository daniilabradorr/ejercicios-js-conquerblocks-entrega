// 2  Contador de Clics

"use strict";

let count = 0;
const btn = document.getElementById("btn-count");
const out = document.getElementById("out-count");

btn.addEventListener("click", () => {
  count++;
  out.textContent = `Clics: ${count}`;
});
