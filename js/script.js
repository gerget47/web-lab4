const tasks = [];
const list = document.querySelector('#tasks');
const template = document.querySelector('#task-template');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty');
const dialog = document.querySelector('#task-dialog');
const form = document.querySelector('#task-form');
const title = document.querySelector('#title');
const status = document.querySelector('#form-status');
const theme = document.querySelector('#theme-button');
let editing = null;

function renderTasks(focusTask) {
  const query = search.value.trim().toLowerCase();
  const matches = tasks.filter(task => task.title.toLowerCase().includes(query));
  const ordered = matches.sort((first, second) => Number(first.done) - Number(second.done));

  list.replaceChildren();
  empty.hidden = ordered.length > 0;
  empty.textContent = query ? 'Ничего не найдено.' : 'Задач пока нет.';

  for (const task of ordered) {
    const row = template.content.firstElementChild.cloneNode(true);
    const checkbox = row.querySelector('input');
    const label = row.querySelector('[data-task-title]');
    label.textContent = task.title;
    row.querySelector('label').classList.toggle('line-through', task.done);
    checkbox.checked = task.done;

    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      renderTasks(task);
    });

    row.querySelector('[data-edit]').addEventListener('click', () => openDialog(task));
    row.querySelector('[data-delete]').addEventListener('click', () => {
      tasks.splice(tasks.indexOf(task), 1);
      renderTasks();
    });

    list.append(row);
    if (task === focusTask) checkbox.focus();
  }
}

function openDialog(task) {
  editing = task;
  document.querySelector('#dialog-title').textContent = task ? 'Редактировать задачу' : 'Новая задача';
  title.value = task ? task.title : '';
  status.hidden = true;
  dialog.showModal();
  title.focus();
}

document.querySelector('#add-task').addEventListener('click', () => openDialog(null));
document.querySelector('#cancel').addEventListener('click', () => dialog.close());
search.addEventListener('input', () => renderTasks());

form.addEventListener('submit', event => {
  event.preventDefault();
  const value = title.value.trim();

  if (!value) {
    status.textContent = 'Введите название задачи.';
    status.hidden = false;
    title.focus();
    return;
  }

  if (editing) {
    editing.title = value;
  } else {
    tasks.push({ title: value, done: false });
  }

  dialog.close();
  renderTasks();
});

theme.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
});
