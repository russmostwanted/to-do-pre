let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const storageKey = "sluchenkov-tasks";

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const itemTemplate = document.querySelector("#to-do__item-template");

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);

  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  return items;
}

function createItem(item) {
  const clone = itemTemplate.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", function () {
    clone.remove();
    const currentItems = collectTasks();
    saveTasks(currentItems);
  });

  duplicateButton.addEventListener("click", function () {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    const currentItems = collectTasks();
    saveTasks(currentItems);
  });

  editButton.addEventListener("click", function () {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", function () {
    textElement.setAttribute("contenteditable", "false");
    const currentItems = collectTasks();
    saveTasks(currentItems);
  });

  return clone;
}

function collectTasks() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach(function (itemNameElement) {
    tasks.push(itemNameElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function handleFormSubmit(evt) {
  evt.preventDefault();

  const taskText = inputElement.value.trim();

  if (!taskText) {
    return;
  }

  listElement.prepend(createItem(taskText));
  items = collectTasks();
  saveTasks(items);
  formElement.reset();
}

formElement.addEventListener("submit", handleFormSubmit);

items = loadTasks();

items.forEach(function (item) {
  listElement.append(createItem(item));
});
