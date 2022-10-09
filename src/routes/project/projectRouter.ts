import express, { Express, Router } from 'express';
import { CommentsController } from '../../controllers/projectController/comments';
import { FileController } from '../../controllers/projectController/fileUpload';
import { ProjectController } from '../../controllers/projectController/project';
import { SubTaskController } from '../../controllers/projectController/subtask';
import { TaskController } from '../../controllers/projectController/task';
import { requireAuth } from '../../middlewares/requireAuth';
import { createTaskAccess, manageProjectAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { taskReviewAuth } from '../../middlewares/taskAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class ProjectManagementRouter {
    app: Express;
    private projectRouter: Router;
    private taskRouter: Router;
    private subTaskRouter: Router;
    private commentRouter: Router;
    private fileRouter: Router;

    private projectController: ProjectController;
    private taskController: TaskController;
    private subtaskController: SubTaskController;
    private commentController: CommentsController;
    private fileController: FileController;

    constructor(app: Express) {
        this.app = app;

        this.projectRouter = express.Router();
        this.projectController = new ProjectController();

        this.taskRouter = express.Router();
        this.taskController = new TaskController();

        this.subTaskRouter = express.Router();
        this.subtaskController = new SubTaskController();

        this.commentRouter = express.Router();
        this.commentController = new CommentsController();

        this.fileRouter = express.Router();
        this.fileController = new FileController();
    }

    projectManagementRouter = () => {
        //Project
        this.projectRouter.post(
            '/create',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.createProject
        );
        this.projectRouter.post(
            '/update',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProject
        );
        this.projectRouter.get('/getall', viewAccess, requireAuth, verifyAuth, this.projectController.getAllProjects);
        this.projectRouter.get(
            '/:projectId',
            // viewAccess,
            // requireAuth,
            // verifyAuth,
            this.projectController.getProjectById
        );

        this.projectRouter.get(
            '/getall/:linkId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.projectController.getByLinkId
        );

        this.projectRouter.post(
            '/get/bymember',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.projectController.getProjectByMember
        );
        this.projectRouter.delete(
            '/delete/:projectId',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.deleteProject
        );
        this.projectRouter.delete(
            '/link/github',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.deleteProject
        );
        this.projectRouter.get(
            '/contributor/:projectId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.projectController.getContributorByProjectId
        );
        this.projectRouter.post(
            '/update/columns',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProjectColumn
        );
        this.projectRouter.post(
            '/update/status',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProjectStatus
        );
        this.projectRouter.post(
            '/update/visibility',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProjectVisibility
        );
        //Tags
        this.projectRouter.get('/list/tags', requireAuth, verifyAuth, this.projectController.listTags);

        //Task
        this.taskRouter.post('/create', createTaskAccess, requireAuth, verifyAuth, this.taskController.createTask);
        this.taskRouter.post('/update', manageProjectAccess, requireAuth, verifyAuth, this.taskController.updateTask);
        this.taskRouter.post('/feedback', requireAuth, verifyAuth, this.taskController.addFeedBack);
        this.taskRouter.get(
            '/alltask/:projectId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.taskController.getTaskForProject
        );
        this.taskRouter.get('/:taskId', viewAccess, requireAuth, verifyAuth, this.taskController.getTaskById);
        this.taskRouter.delete(
            '/:taskId',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.taskController.deleteTask
        );
        this.taskRouter.post('/assign', manageProjectAccess, requireAuth, verifyAuth, this.taskController.assignTask);
        this.taskRouter.post(
            '/update/column',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.taskController.updateTaskColumn
        );
        this.taskRouter.post('/review', taskReviewAuth, requireAuth, verifyAuth, this.taskController.reviewTask);
        this.taskRouter.post(
            '/update/position',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.taskController.updateTaskPosition
        );
        this.taskRouter.get(
            '/get/personaltask/:memberId',
            requireAuth,
            verifyAuth,
            this.taskController.getMemberPersonalTask
        );
        this.taskRouter.get(
            '/get/assignedtask/:memberId',
            requireAuth,
            verifyAuth,
            this.taskController.getMemberAssignedTask
        );

        //Subtask
        this.subTaskRouter.post('/create', requireAuth, verifyAuth, this.subtaskController.createSubtask);
        this.subTaskRouter.post('/update', requireAuth, verifyAuth, this.subtaskController.updateSubtask);
        this.subTaskRouter.get('/allsubtask/:taskId', requireAuth, verifyAuth, this.subtaskController.getAllSubtasks);
        this.subTaskRouter.get('/:subtaskId', requireAuth, verifyAuth, this.subtaskController.getSubtask);
        this.subTaskRouter.delete('/:subtaskId', requireAuth, verifyAuth, this.subtaskController.deleteSubtask);

        //Comments
        this.commentRouter.post('/create', requireAuth, verifyAuth, this.commentController.createComment);
        this.commentRouter.get('/list/linkId', requireAuth, verifyAuth, this.commentController.listComment);
        this.commentRouter.post('/update', requireAuth, verifyAuth, this.commentController.updateComment);
        this.commentRouter.delete('/delete/:commentId', requireAuth, verifyAuth, this.commentController.deleteComment);

        // //projectfile
        // this.fileRouter.post(
        //     '/project/upload',

        //     this.fileController.uploadProjectFile
        // );
        // this.fileRouter.get(
        //     '/project/list/:projectId',

        //     this.fileController.getProjectFile
        // );
        // this.fileRouter.delete(
        //     '/project/delete/:fileId',

        //     this.fileController.deleteProjectFile
        // );

        // //taskfile
        // this.fileRouter.post(
        //     '/task/upload',

        //     this.fileController.uploadTaskFile
        // );
        // this.fileRouter.get(
        //     '/task/list/:taskId',

        //     this.fileController.getTaskFile
        // );
        // this.fileRouter.delete(
        //     '/task/delete/:fileId',

        //     this.fileController.deleteTaskFile
        // );

        //Adding the router to the app
        this.app.use('/api/project', this.projectRouter);
        this.app.use('/api/task', this.taskRouter);
        this.app.use('/api/subtask', this.subTaskRouter);
        this.app.use('/api/comment', this.commentRouter);
    };
}
