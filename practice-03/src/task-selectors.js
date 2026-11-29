// Отбор по фильтру. Не меняет входной массив и объекты задач.
export function getVisibleTasks(tasks, filter = "all") {
  if (filter === "pending") return tasks.filter((task) => task.completed === false);
  if (filter === "completed") return tasks.filter((task) => task.completed === true);
  return [...tasks]; // "all": новый массив, порядок сохранён
}
