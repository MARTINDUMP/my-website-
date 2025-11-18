const daySelect = document.getElementById('day');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('weeklyTasks')) || {};

// Load tasks for the selected day
function loadTasks() {
    const day = daySelect.value;
    taskList.innerHTML = '';
    if(tasks[day]) {
        tasks[day].forEach(task => addTaskToDOM(task.text, task.completed));
    }
}

// Add task to DOM
function addTaskToDOM(text, completed) {
    const li = document.createElement('li');
    li.textContent = text;
    if(completed) li.classList.add('completed');

    // Complete task on click
    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        updateLocalStorage();
    });

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
        updateLocalStorage();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
}

// Update localStorage
function updateLocalStorage() {
    const day = daySelect.value;
    tasks[day] = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        tasks[day].push({
            text: li.firstChild.textContent,
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('weeklyTasks', JSON.stringify(tasks));
}

// Add new task
addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if(text !== '') {
        addTaskToDOM(text, false);
        updateLocalStorage();
        taskInput.value = '';
    }
});

// Clear completed tasks
clearCompletedBtn.addEventListener('click', () => {
    document.querySelectorAll('#taskList li.completed').forEach(li => li.remove());
    updateLocalStorage();
});

// Change day
daySelect.addEventListener('change', loadTasks);

// Initial load
loadTasks();