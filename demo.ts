import { TaskManager } from './src/services/TaskManager';

const manager = new TaskManager();

console.log("--- Sprint Demo Start ---");
manager.createUser("Abhishek", "palliabhishek17@gmail.com");
manager.createTask("Finalize Sprint Submission");

console.log("\n--- Testing Assignment ---");
manager.assignTask(1, "Abhishek");

console.log("\n--- Final Task List ---");
manager.listTasks();
console.log("--- Sprint Demo End ---");