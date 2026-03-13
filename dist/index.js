"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TaskManager_1 = require("./services/TaskManager");
const manager = new TaskManager_1.TaskManager();
const [, , command, ...args] = process.argv;
switch (command) {
    case 'create-user':
        manager.createUser(args[0], args[1]);
        break;
    case 'create-task':
        manager.createTask(args.join(' '));
        break;
    case 'assign-task':
        manager.assignTask(parseInt(args[0]), args[1]);
        break;
    case 'list-tasks':
        manager.listTasks();
        break;
    case 'complete-task':
        manager.completeTask(parseInt(args[0]));
        break;
    default:
        console.log("Unknown command. Available: create-user, create-task, assign-task, list-tasks, complete-task");
}
