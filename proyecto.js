const addButton = document.getElementById('addButton');
const taskNameInput = document.getElementById('taskName');
const taskStateSelect = document.getElementById('taskState');
const errorMessage = document.getElementById('errorMessage');
const loader = document.getElementById('loader');


window.addEventListener('load', () => {
  setTimeout(() => {
    loader.style.display = 'none';
  }, 2000);
});

function addTask() {
  const name = taskNameInput.value.trim();
  const state = taskStateSelect.value;

  if (name === '' || state === '') {
    errorMessage.classList.remove('hidden');
    return;
  }

  errorMessage.classList.add('hidden');

  const button = document.createElement('button');
  button.textContent = name;
  button.classList.add('task-button', state);

  document.getElementById(state).appendChild(button);

  taskNameInput.value = '';
  taskStateSelect.value = '';
  taskNameInput.focus();
}

addButton.addEventListener('click', addTask);

taskNameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});
