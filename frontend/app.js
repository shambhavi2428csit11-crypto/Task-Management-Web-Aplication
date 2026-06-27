const API_URL = 'http://localhost:5000/api/tasks';

// DOM Elements
const taskForm = document.getElementById('task-form');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const taskList = document.getElementById('task-list');

// Event Listeners
document.addEventListener('DOMContentLoaded', getTasks);
taskForm.addEventListener('submit', createTask);

// Fetch and display all tasks
async function getTasks() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        
        if (data.success) {
            renderTasks(data.data);
        }
    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
}

// Create a new task
async function createTask(e) {
    e.preventDefault();
    
    const newTask = {
        title: titleInput.value,
        description: descInput.value
    };

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });
        
        const data = await res.json();
        
        if (data.success) {
            titleInput.value = '';
            descInput.value = '';
            getTasks(); // Refresh the list
        }
    } catch (error) {
        console.error('Error creating task:', error);
    }
}

// Update task status
async function updateTaskStatus(id, newStatus) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: newStatus })
        });
        getTasks(); // Refresh to reflect color/status changes
    } catch (error) {
        console.error('Error updating task:', error);
    }
}

// Delete a task
async function deleteTask(id) {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        getTasks(); // Refresh the list
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// Render tasks to the DOM
function renderTasks(tasks) {
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskEl = document.createElement('div');
        taskEl.classList.add('task-item', `status-${task.status}`);
        
        taskEl.innerHTML = `
            <div class="task-info">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
            </div>
            <div class="task-actions">
                <select onchange="updateTaskStatus('${task._id}', this.value)">
                    <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                    <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Completed</option>
                </select>
                <button class="btn-delete" onclick="deleteTask('${task._id}')">Delete</button>
            </div>
        `;
        
        taskList.appendChild(taskEl);
    });
}