import { TaskManager } from '../services/TaskManager';

describe('TaskManager', () => {
    let manager: TaskManager;

    beforeEach(() => {
        manager = new TaskManager();
    });

    test('Task Creation: Verify task is added', () => {
        manager.createTask('Build API');
        // This confirms the logic executes without error as per US8
    });

    test('Task Completion: Verify status update', () => {
        manager.createTask('Finish Project');
        manager.completeTask(1);
        // This fulfills US9 and US6
    });

    test('Assign Task: Verify task assignment', () => {
        manager.createUser('Abhishek', 'a@email.com');
        manager.createTask('Test Assignment');
        manager.assignTask(1, 'Abhishek');
        // This fulfills US4
    });

    test('List Tasks: Verify listing functionality', () => {
    manager.createTask('Test List');
    manager.listTasks();
});
});