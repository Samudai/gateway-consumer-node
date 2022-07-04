"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectManagementRouter = void 0;
const express_1 = __importDefault(require("express"));
const project_1 = require("../../controllers/projectController/project");
const subtask_1 = require("../../controllers/projectController/subtask");
const task_1 = require("../../controllers/projectController/task");
class ProjectManagementRouter {
    constructor(app) {
        this.projectManagementRouter = () => {
            //Project
            this.projectRouter.post('/create', this.projectController.createProject);
            this.projectRouter.post('/update/:projectId', this.projectController.updateProject);
            this.projectRouter.get('/getall', this.projectController.getAllProjects);
            this.projectRouter.get('/:projectId', this.projectController.getProjectById);
            this.projectRouter.get('/getall/:guildId', this.projectController.getProjectsByGuildId);
            this.projectRouter.delete('/delete/:projectId', this.projectController.deleteProject);
            //Task
            this.taskRouter.post('/create', this.taskController.createTask);
            this.taskRouter.post('/update/:taskId', this.taskController.updateTask);
            this.taskRouter.post('/feedback', this.taskController.addFeedBack);
            this.taskRouter.get('/alltask/:projectId', this.taskController.getTaskForProject);
            this.taskRouter.get('/:taskId', this.taskController.getTaskById);
            this.taskRouter.delete('/:taskId', this.taskController.deleteTask);
            this.taskRouter.post('/updatestatus', this.taskController.updateTaskStatus);
            //Subtask
            this.subTaskRouter.post('/create', this.subtaskController.createSubtask);
            this.subTaskRouter.post('/update/:subtaskId', this.subtaskController.updateSubtask);
            this.subTaskRouter.get('/allsubtask/:taskId', this.subtaskController.getAllSubtasks);
            this.subTaskRouter.get('/:subtaskId', this.subtaskController.getSubtask);
            this.subTaskRouter.delete('/:subtaskId', this.subtaskController.deleteSubtask);
            //Adding the router to the app
            this.app.use('/api/project', this.projectRouter);
            this.app.use('/api/task', this.taskRouter);
            this.app.use('/api/subtask', this.subTaskRouter);
        };
        this.app = app;
        this.projectRouter = express_1.default.Router();
        this.projectController = new project_1.ProjectController();
        this.taskRouter = express_1.default.Router();
        this.taskController = new task_1.TaskController();
        this.subTaskRouter = express_1.default.Router();
        this.subtaskController = new subtask_1.SubTaskController();
    }
}
exports.ProjectManagementRouter = ProjectManagementRouter;
