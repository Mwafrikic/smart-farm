// ========================================
// SmartFarm - Tasks Module
// ========================================

// Initialize Tasks Module
document.addEventListener('DOMContentLoaded', () => {
    initializeTasks();
});

// Initialize Tasks
function initializeTasks() {
    const taskForm = document.getElementById('taskForm');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Form submission
    taskForm.addEventListener('submit', handleTaskSubmit);
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadTasks(btn.dataset.filter);
        });
    });
    
    // Set default date to today
    document.getElementById('taskDate').valueAsDate = new Date();
    
    // Load initial tasks
    loadTasks('all');
}

// Handle Task Submit
function handleTaskSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const category = document.getElementById('taskCategory').value;
    const priority = document.getElementById('taskPriority').value;
    const date = document.getElementById('taskDate').value;
    
    // Create task
    const task = {
        id: Date.now(),
        title,
        description,
        category,
        priority,
        date,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Save task
    AppState.data.tasks.push(task);
    saveState();
    
    // Reload tasks
    loadTasks(getCurrentFilter());
    refreshDashboard();
    
    // Show success
    showToast('Task added successfully!', 'success');
    
    // Reset form
    taskForm.reset();
    document.getElementById('taskDate').valueAsDate = new Date();
}

// Get Current Filter
function getCurrentFilter() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'all';
}

// Load Tasks
function loadTasks(filter = 'all') {
    const taskList = document.getElementById('taskList');
    let tasks = AppState.data.tasks || [];
    
    // Filter tasks
    if (filter === 'pending') {
        tasks = tasks.filter(t => !t.completed);
    } else if (filter === 'completed') {
        tasks = tasks.filter(t => t.completed);
    }
    
    // Sort by date and priority
    tasks.sort((a, b) => {
        // Completed tasks go to bottom
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        
        // Sort by date
        return new Date(a.date) - new Date(b.date);
    });
    
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <p class="empty-state">
                ${filter === 'all' ? 'No tasks yet. Add your first task above!' : 
                  filter === 'pending' ? 'No pending tasks. Great job!' : 
                  'No completed tasks yet.'}
            </p>
        `;
        return;
    }
    
    taskList.innerHTML = tasks.map(task => createTaskHTML(task)).join('');
    
    // Add event listeners to task items
    taskList.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('click', (e) => {
            const taskId = parseInt(e.target.closest('.task-checkbox').dataset.id);
            toggleTaskComplete(taskId);
        });
    });
    
    taskList.querySelectorAll('.delete-task-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = parseInt(e.target.closest('.delete-task-btn').dataset.id);
            deleteTask(taskId);
        });
    });
}

// Create Task HTML
function createTaskHTML(task) {
    const icon = getCategoryIcon(task.category);
    const priorityClass = getPriorityClass(task.priority);
    
    return `
        <div class="task-item ${priorityClass} ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <div class="task-checkbox ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                ${task.completed ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <div class="task-info">
                <h4 class="task-title">${escapeHtml(task.title)}</h4>
                <div class="task-meta">
                    <span><i class="fas ${icon}"></i> ${capitalize(task.category)}</span>
                    <span><i class="fas fa-flag"></i> ${capitalize(task.priority)}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(task.date)}</span>
                </div>
                ${task.description ? `<p style="margin-top: 0.5rem; color: var(--text-secondary); font-size: 0.9rem;">${escapeHtml(task.description)}</p>` : ''}
            </div>
            <div class="task-actions">
                <button class="task-action-btn delete-task-btn" data-id="${task.id}" title="Delete task">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

// Toggle Task Complete
function toggleTaskComplete(taskId) {
    const task = AppState.data.tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveState();
        loadTasks(getCurrentFilter());
        refreshDashboard();
        
        showToast(task.completed ? 'Task completed!' : 'Task marked as pending', 'success');
    }
}

// Delete Task
function deleteTask(taskId) {
    AppState.data.tasks = AppState.data.tasks.filter(t => t.id !== taskId);
    saveState();
    loadTasks(getCurrentFilter());
    refreshDashboard();
    
    showToast('Task deleted', 'success');
}

// Capitalize First Letter
function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export for global access
window.loadTasks = loadTasks;
