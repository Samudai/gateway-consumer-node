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
const requireAuth_1 = require("../../middlewares/requireAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
class ProjectManagementRouter {
    constructor(app) {
        this.projectManagementRouter = () => {
            //Project
            this.projectRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectController.createProject);
            this.projectRouter.post('/update/:projectId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectController.updateProject);
            this.projectRouter.get('/getall', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectController.getAllProjects);
            this.projectRouter.get('/:projectId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectController.getProjectById);
            this.projectRouter.get('/getall/:guildId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectController.getProjectsByGuildId);
            this.projectRouter.delete('/delete/:projectId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectController.deleteProject);
            //Task
            this.taskRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.createTask);
            this.taskRouter.post('/update/:taskId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.updateTask);
            this.taskRouter.post('/feedback', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.addFeedBack);
            this.taskRouter.get('/alltask/:projectId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.getTaskForProject);
            this.taskRouter.get('/:taskId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.getTaskById);
            this.taskRouter.delete('/:taskId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.deleteTask);
            this.taskRouter.post('/updatestatus', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.taskController.updateTaskStatus);
            //Subtask
            this.subTaskRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.subtaskController.createSubtask);
            this.subTaskRouter.post('/update/:subtaskId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.subtaskController.updateSubtask);
            this.subTaskRouter.get('/allsubtask/:taskId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.subtaskController.getAllSubtasks);
            this.subTaskRouter.get('/:subtaskId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.subtaskController.getSubtask);
            this.subTaskRouter.delete('/:subtaskId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.subtaskController.deleteSubtask);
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
