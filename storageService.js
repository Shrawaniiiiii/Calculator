export class StorageService {
    constructor(storageKey = 'too_do_tasks') {
        this.storageKey = storageKey;
    }

    getTasks() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Failed to read from localStorage:', error);
            return [];
        }
    }

    saveTasks(tasks) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(tasks));
            return true;
        } catch (error) {
            console.error('Failed to write to localStorage:', error);
            return false;
        }
    }
}