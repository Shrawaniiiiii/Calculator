import { TaskManager } from './taskManager.js';
import { DOMController } from './domController.js';

class App {
    constructor() {
        this.taskManager = new TaskManager();
        this.domController = new DOMController(this.taskManager);
    }

    init() {
        this.domController.render();
        console.log('✨ Too Do List initialized successfully with pink vibes! ✨');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});