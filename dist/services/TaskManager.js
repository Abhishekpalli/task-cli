"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskManager = void 0;
class TaskManager {
    constructor() {
        this.tasks = [];
        this.users = [];
    }
    // US2: Create User
    createUser(name, email) {
        const existingUser = this.users.find(u => u.email === email);
        if (existingUser) {
            console.log("User already exists.");
            return;
        }
        const newUser = { name, email };
        this.users.push(newUser);
        console.log(`User created: ${name}`);
    }
    // US3: Create Task
    createTask(title) {
        const newTask = {
            id: this.tasks.length + 1,
            title: title,
            status: 'Pending'
        };
        this.tasks.push(newTask);
        console.log(`Task created: ${title}`);
    }
    // US4: Assign Task to User
    assignTask(taskId, userName) {
        const task = this.tasks.find(t => t.id === taskId);
        const user = this.users.find(u => u.name === userName);
        if (!task) {
            console.log("Task not found.");
            return;
        }
        if (!user) {
            console.log("User not found.");
            return;
        }
        task.assignedTo = user.name;
        console.log(`Task assigned to ${userName}`);
    }
    // US6: Mark task as completed
    completeTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) {
            console.log("Task not found.");
            return;
        }
        task.status = 'Completed';
        console.log("Task marked as completed.");
    }
    // US5: List all tasks
    listTasks() {
        if (this.tasks.length === 0) {
            console.log("No tasks found.");
            return;
        }
        this.tasks.forEach(t => {
            const assigned = t.assignedTo
                ? `(Assigned to: ${t.assignedTo})`
                : "(Unassigned)";
            console.log(`ID: ${t.id} | [${t.status}] ${t.title} ${assigned}`);
        });
    }
}
exports.TaskManager = TaskManager;
