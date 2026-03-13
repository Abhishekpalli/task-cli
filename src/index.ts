import { TaskManager } from './services/TaskManager';

const manager = new TaskManager();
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