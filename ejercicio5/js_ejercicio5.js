//5 Calculadora Sencilla

"use strict";

const a = document.getElementById("a");
const b = document.getElementById("b");
const out = document.getElementById("result");
const buttons = document.querySelectorAll("[data-op]");

const getNumber = (el) => parseFloat(el.value.replace(",", "."));

const calc = (op) => {
  const x = getNumber(a);
  const y = getNumber(b);
  if (Number.isNaN(x) || Number.isNaN(y)) {
    out.textContent = "Introduce dos números válidos.";
    return;
  }
  if (op === "div" && y === 0) {
    out.textContent = "Error: división por cero.";
    return;
  }
  const ops = {
    sum: x + y,
    sub: x - y,
    mul: x * y,
    div: x / y,
  };
  out.textContent = `Resultado: ${ops[op]}`;
};

buttons.forEach((btn) =>
  btn.addEventListener("click", () => calc(btn.dataset.op))
);
