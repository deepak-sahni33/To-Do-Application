// DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', loadTasks);

// Event listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Add to UI
    createTaskElement(task);

    // Save to localStorage
    saveTaskToStorage(task);

    // Clear input
    taskInput.value = '';
}

// Function to create task element in UI
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;

    if (task.completed) {
        li.classList.add('completed');
    }

    li.innerHTML = `
        <span class="task-text">${task.text}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Event listeners for task text (toggle complete) and delete button
    const taskText = li.querySelector('.task-text');
    const deleteBtn = li.querySelector('.delete-btn');

    taskText.addEventListener('click', () => toggleTask(task.id));
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    taskList.appendChild(li);
}

// Function to toggle task completion
function toggleTask(id) {
    const tasks = getTasksFromStorage();
    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        saveTasksToStorage(tasks);
        updateTaskUI(id);
    }
}

// Function to delete a task
function deleteTask(id) {
    const tasks = getTasksFromStorage();
    const updatedTasks = tasks.filter(task => task.id !== id);
    saveTasksToStorage(updatedTasks);

    // Remove from UI
    const taskElement = document.querySelector(`[data-id="${id}"]`);
    if (taskElement) {
        taskElement.remove();
    }
}

// Function to update task UI (for toggle)
function updateTaskUI(id) {
    const taskElement = document.querySelector(`[data-id="${id}"]`);
    if (taskElement) {
        taskElement.classList.toggle('completed');
    }
}

// Function to load tasks from localStorage
function loadTasks() {
    const tasks = getTasksFromStorage();
    tasks.forEach(task => createTaskElement(task));
}

// Function to get tasks from localStorage
function getTasksFromStorage() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

// Function to save a single task to localStorage
function saveTaskToStorage(task) {
    const tasks = getTasksFromStorage();
    tasks.push(task);
    saveTasksToStorage(tasks);
}

// Function to save all tasks to localStorage
function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}