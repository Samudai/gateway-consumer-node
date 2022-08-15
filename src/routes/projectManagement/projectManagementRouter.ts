import express, { Express, Router } from 'express';
import { ProjectController } from '../../controllers/projectController/project';
import { SubTaskController } from '../../controllers/projectController/subtask';
import { TaskController } from '../../controllers/projectController/task';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { taskReviewAuth } from '../../middlewares/taskAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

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
    this.projectRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.projectController.createProject);
    this.projectRouter.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.projectController.updateProject);
    this.projectRouter.get('/getall', memberRoleAuth, requireAuth, verifyAuth, this.projectController.getAllProjects);
    this.projectRouter.get(
      '/:projectId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectController.getProjectById
    );

    this.projectRouter.get(
      '/getall/:daoId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectController.getProjectByDaoId
    );

    this.projectRouter.post(
      '/get/member',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectController.getProjectByMember
    );
    this.projectRouter.delete(
      '/delete/:projectId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.projectController.deleteProject
    );

    //Tags
    this.projectRouter.get('/list/tags', memberRoleAuth, requireAuth, verifyAuth, this.projectController.listTags);

    //Task
    this.taskRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.taskController.createTask);
    this.taskRouter.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.taskController.updateTask);
    this.taskRouter.post(
      '/assign/member',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.taskController.assignTaskForMember
    );
    this.taskRouter.post('/assign/clan', adminRoleAuth, requireAuth, verifyAuth, this.taskController.assignTaskForClan);
    this.taskRouter.post('/feedback', adminRoleAuth, requireAuth, verifyAuth, this.taskController.addFeedBack);
    this.taskRouter.get(
      '/alltask/:projectId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.taskController.getTaskForProject
    );
    this.taskRouter.get('/:taskId', memberRoleAuth, requireAuth, verifyAuth, this.taskController.getTaskById);
    this.taskRouter.delete('/:taskId', adminRoleAuth, requireAuth, verifyAuth, this.taskController.deleteTask);
    this.taskRouter.post('/updatestatus', adminRoleAuth, requireAuth, verifyAuth, this.taskController.updateTaskStatus);
    this.taskRouter.post(
      '/review',
      adminRoleAuth,
      taskReviewAuth,
      requireAuth,
      verifyAuth,
      this.taskController.reviewTask
    );

    //Subtask
    this.subTaskRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.subtaskController.createSubtask);
    this.subTaskRouter.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.subtaskController.updateSubtask);
    this.subTaskRouter.get(
      '/allsubtask/:taskId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.subtaskController.getAllSubtasks
    );
    this.subTaskRouter.get('/:subtaskId', memberRoleAuth, requireAuth, verifyAuth, this.subtaskController.getSubtask);
    this.subTaskRouter.delete(
      '/:subtaskId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.subtaskController.deleteSubtask
    );

    //Adding the router to the app
    this.app.use('/api/project', this.projectRouter);
    this.app.use('/api/task', this.taskRouter);
    this.app.use('/api/subtask', this.subTaskRouter);
  };
}
