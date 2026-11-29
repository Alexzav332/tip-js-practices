import { getTaskStats } from "./task-service.js";

const PRIORITY_LABELS = { low: "Низкий", medium: "Средний", high: "Высокий" };

function createText(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text; // только текст, не HTML
  return node;
}

function createActionButton(action, label, pressed) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  if (pressed !== undefined) button.setAttribute("aria-pressed", String(pressed));
  button.append(createText("span", "action-label", label));
  return button;
}

export function createTaskElement(task) {
  const card = document.createElement("li");
  card.className = "task-card";
  if (task.completed) card.classList.add("is-completed");
  card.dataset.taskId = String(task.id);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  actions.append(
    createActionButton("toggle", "Выполнена", task.completed),
    createActionButton("delete", "Удалить")
  );

  card.append(
    createText("h3", "task-title", task.title),
    createText("span", "task-status", task.completed ? "Выполнена" : "В работе"),
    createText("span", "task-priority", PRIORITY_LABELS[task.priority] ?? task.priority),
    actions
  );
  return card;
}

export function renderTaskList(listElement, tasks) {
  listElement.replaceChildren(...tasks.map(createTaskElement)); // сам ul остаётся
}

export function renderSummary(summaryElement, tasks, visibleCount) {
  const stats = getTaskStats(tasks);
  // ПРЕДПОЛОЖЕНИЕ: getTaskStats возвращает { total, completed, pending, progress }.
  // Если в вашей ПР2 поля называются иначе (например percent), поправьте только эти строки.
  const progress = Number.isFinite(stats.progress) ? stats.progress : 0;
  const values = {
    total: stats.total,
    completed: stats.completed,
    pending: stats.pending,
    progress: progress.toFixed(1) + "%",
    visible: visibleCount,
  };
  for (const [name, value] of Object.entries(values)) {
    const node = summaryElement.querySelector(`[data-stat="${name}"]`);
    if (node) node.textContent = String(value);
  }
}

export function renderEmptyState(messageElement, total, visibleCount) {
  if (visibleCount > 0) {
    messageElement.textContent = "";
    messageElement.hidden = true;
    return;
  }
  messageElement.textContent = total === 0 ? "Список задач пуст." : "Нет задач по выбранному фильтру.";
  messageElement.hidden = false;
}
