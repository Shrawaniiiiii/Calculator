import { StorageService } from './storageService.js';

export class TaskManager {
    constructor() {
        this.storage = new StorageService();
        this.tasks = this.storage.getTasks();
        this.currentFilter = 'all';
    }

    getTasks() {
        if (this.currentFilter === 'active') {
            return this.tasks.filter(task => !task.completed);
        }
        if (this.currentFilter === 'completed') {
            return this.tasks.filter(task => task.completed);
        }
        return this.tasks;
    }

    setFilter(filter) {
        this.currentFilter = filter;
    }

    addTask(title, dueDate) {
        const newTask = {
            id: 'task_' + Date.now() + Math.random().toString(36.substring(2, 9)),
            title: title.trim(),
            dueDate: dueDate,
            completed: false,
            createdAt: new Date().toISOString()
        };
        this.tasks.unshift(newTask);
        this.sync();
        return newTask;
    }

    updateTask(id, updates) {
        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                return { ...task, ...updates };
            }
            return task;
        });
        this.sync();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.sync();
    }

    toggleTaskCompletion(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.sync();
        }
    }

    sync() {
        this.storage.saveTasks(this.tasks);
    }
}