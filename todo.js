const input = document.getElementById("values");
const list = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

showTodos();

function Add() {
  const text = input.value.trim();

  if (text === "") return;

  todos.push(text);
  localStorage.setItem("todos", JSON.stringify(todos));

  input.value = "";
  showTodos();
}

function showTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo;

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";

    delBtn.addEventListener("click", () => {
      deleteTodo(index);
    });

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}


function deleteTodo(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  showTodos();
}
