export class DOMController {
    constructor(taskManager) {
        this.taskManager = taskManager;
        this.initElements();
        this.bindEvents();
    }

    initElements() {
        this.taskForm = document.getElementById('task-form');
        this.taskTitleInput = document.getElementById('task-title');
        this.taskDateInput = document.getElementById('task-date');
        this.taskList = document.getElementById('task-list');
        this.emptyState = document.getElementById('empty-state');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // Set default date to today
        const today = new Date().toISOString().split('T')[0];
        this.taskDateInput.value = today;
    }

    bindEvents() {
        this.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = this.taskTitleInput.value;
            const date = this.taskDateInput.value;
            if (title.trim()) {
                this.taskManager.addTask(title, date);
                this.taskTitleInput.value = '';
                this.render();
            }
        });

        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const filter = e.target.getAttribute('data-filter');
                this.taskManager.setFilter(filter);
                this.render();
            });
        });

        this.taskList.addEventListener('click', (e) => {
            const target = e.target;
            const taskItem = target.closest('.task-item');
            if (!taskItem) return;
            const taskId = taskItem.dataset.id;

            if (target.classList.contains('task-checkbox')) {
                this.taskManager.toggleTaskCompletion(taskId);
                this.render();
            } else if (target.classList.contains('delete-btn')) {
                this.taskManager.deleteTask(taskId);
                this.render();
            } else if (target.classList.contains('edit-btn')) {
                this.handleEdit(taskId, taskItem);
            }
        });
    }

    handleEdit(taskId, taskItem) {
        const tasks = this.taskManager.getTasks();
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        const newTitle = prompt('Edit your task title:', task.title);
        if (newTitle !== null && newTitle.trim() !== '') {
            this.taskManager.updateTask(taskId, { title: newTitle.trim() });
            this.render();
        }
    }

    render() {
        const tasks = this.taskManager.getTasks();
        this.taskList.innerHTML = '';

        if (tasks.length === 0) {
            this.emptyState.classList.remove('hidden');
        } else {
            this.emptyState.classList.add('hidden');
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item ${task.completed ? 'completed' : ''}`;
                li.dataset.id = task.id;

                li.innerHTML = `
                    <div class="task-info">
                        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                        <div class="task-details">
                            <span class="task-title">${this.escapeHTML(task.title)}</span>
                            <span class="task-date">Due: ${task.dueDate || 'No date'}</span>
                        </div>
                    </div>
                    <div class="task-actions">
                        <button class="action-btn edit-btn" title="Edit Task">✏️</button>
                        <button class="action-btn delete-btn" title="Delete Task">🗑️</button>
                    </div>
                `;
                this.taskList.appendChild(li);
            });
        }
    }

    escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
}