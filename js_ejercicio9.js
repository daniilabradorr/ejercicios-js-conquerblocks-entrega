//9  Lista de Tareas con LocalStorage

"use strict";
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-task");
const list = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-completed");

const STORAGE_KEY = "tasks_v1";
let tasks = [];

const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
const load = () => {
  try {
    tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    tasks = [];
  }
};
const render = () => {
  list.innerHTML = "";
  tasks.forEach((t) => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = t.completed;
    chk.dataset.id = t.id;
    const span = document.createElement("span");
    span.textContent = t.text;
    if (t.completed) span.style.textDecoration = "line-through";
    label.append(chk, " ", span);
    li.appendChild(label);
    list.appendChild(li);
  });
};

const addTask = () => {
  const text = input.value.trim();
  if (!text) return;
  const task = { id: String(Date.now()), text, completed: false };
  tasks.push(task);
  input.value = "";
  save();
  render();
  input.focus();
};

list.addEventListener("change", (e) => {
  if (e.target.matches('input[type="checkbox"]')) {
    const id = e.target.dataset.id;
    const t = tasks.find((x) => x.id === id);
    if (t) t.completed = e.target.checked;
    save();
    render();
  }
});

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  save();
  render();
});

load();
render();
