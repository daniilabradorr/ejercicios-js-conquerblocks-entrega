//7  Generador de Contraseñas Aleatorias


"use strict";

const lengthInput = document.getElementById("length");
const btn = document.getElementById("generate");
const out = document.getElementById("password");
const msg = document.getElementById("message");

const CHARS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  nums: "0123456789",
  special: "!@#$%^&*()-_=+[]{};:,.?/|~",
};

const all = CHARS.lower + CHARS.upper + CHARS.nums + CHARS.special;

const randomInt = (max) => Math.floor(Math.random() * max);
const randomChar = (str) => str[randomInt(str.length)];

const generate = (len) => {
  const required = [
    randomChar(CHARS.lower),
    randomChar(CHARS.upper),
    randomChar(CHARS.nums),
    randomChar(CHARS.special),
  ];
  const rest = Array.from({ length: len - required.length }, () =>
    randomChar(all)
  );
  const arr = required.concat(rest);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
};

btn.addEventListener("click", () => {
  const len = parseInt(lengthInput.value, 10);
  if (!len || len < 4) {
    msg.textContent = "La longitud debe ser mayor o igual a 4.";
    out.textContent = "";
    return;
  }
  msg.textContent = "";
  out.textContent = generate(len);
});
