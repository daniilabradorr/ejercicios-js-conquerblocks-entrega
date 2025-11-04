//4  Filtro de Búsqueda en Tiempo Real

"use strict";

const search = document.getElementById("search");
const list = document.getElementById("list");
const items = Array.from(list.querySelectorAll("li"));

const filter = () => {
  const q = search.value.toLowerCase();
  items.forEach((li) => {
    const text = li.textContent.toLowerCase();
    li.style.display = text.includes(q) ? "" : "none";
  });
};

search.addEventListener("input", filter);
