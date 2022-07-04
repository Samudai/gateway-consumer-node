import express, { Express, Router } from 'express';
import { ProjectController } from '../../controllers/projectController/project';
import { SubTaskController } from '../../controllers/projectController/subtask';
import { TaskController } from '../../controllers/projectController/task';

export class ProjectManagementRouter {
  app: Express;
  private projectRouter: Router;
  private taskRouter: Router;
  private subTaskRouter: Router;
  private projectController: ProjectController;
  private taskController: TaskController;
  private subtaskController: SubTaskController;

  constructor(app: Express) {
    this.app = app;

    this.projectRouter = express.Router();
    this.projectController = new ProjectController();

    this.taskRouter = express.Router();
    this.taskController = new TaskController();

    this.subTaskRouter = express.Router();
    this.subtaskController = new SubTaskController();
  }

  projectManagementRouter = () => {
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
}
