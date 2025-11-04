//8  Contador de Palabras y Caracteres

"use strict";

const ta = document.getElementById("text");
const charsOut = document.getElementById("chars");
const palabrasFuera = document.getElementById("words");

const update = () => {
  const value = ta.value;
  const chars = value.replace(/\s+/g, ""); //eliminotodos los espacios en blanco
  const words = value.trim().split(/\s+/).filter(Boolean);
  charsOut.textContent = chars.length;
  palabrasFuera.textContent = value.trim() ? words.length : 0;
};

ta.addEventListener("input", update);
update();
