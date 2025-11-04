// 3  Lista Dinámica

"use strict";

const input = document.getElementById("item-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("list");

const createItem = (text) => {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  const del = document.createElement("button");
  del.textContent = "Eliminar";
  del.className = "del-btn";
  li.append(span, " ", del);
  return li;
};

const addItem = () => {
  const text = input.value.trim();
  if (!text) return;
  list.appendChild(createItem(text));
  input.value = "";
  input.focus();
};

addBtn.addEventListener("click", addItem);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addItem();
});

list.addEventListener("click", (e) => {
  if (e.target.matches(".del-btn")) {
    e.target.closest("li").remove();
  }
});
