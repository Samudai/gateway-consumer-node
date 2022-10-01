import express, { Express, Router } from 'express';
import { CommentsController } from '../../controllers/projectController/comments';
import { FileController } from '../../controllers/projectController/fileUpload';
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
        this.projectRouter.post('/create', this.projectController.createProject);
        this.projectRouter.post('/update', this.projectController.updateProject);
        this.projectRouter.get('/getall', this.projectController.getAllProjects);
        this.projectRouter.get(
            '/:projectId',

            this.projectController.getProjectById
        );

        this.projectRouter.get(
            '/getall/:linkId',

            this.projectController.getByLinkId
        );

        this.projectRouter.post(
            '/get/bymember',

            this.projectController.getProjectByMember
        );
        this.projectRouter.delete(
            '/delete/:projectId',

            this.projectController.deleteProject
        );
        this.projectRouter.delete(
            '/link/github',

            this.projectController.deleteProject
        );
        this.projectRouter.get('/contributor/:projectId', this.projectController.getContributorByProjectId);
        this.projectRouter.post('/update/columns', this.projectController.updateProjectColumn);
        this.projectRouter.post('/update/status', this.projectController.updateProjectStatus);
        //Tags
        this.projectRouter.get('/list/tags', this.projectController.listTags);

        //Task
        this.taskRouter.post('/create', this.taskController.createTask);
        this.taskRouter.post('/update', this.taskController.updateTask);
        this.taskRouter.post('/feedback', this.taskController.addFeedBack);
        this.taskRouter.get('/alltask/:projectId', this.taskController.getTaskForProject);
        this.taskRouter.get('/:taskId', this.taskController.getTaskById);
        this.taskRouter.delete('/:taskId', this.taskController.deleteTask);
        this.taskRouter.post('/assign', this.taskController.assignTask);
        this.taskRouter.post('/update/column', this.taskController.updateTaskColumn);
        this.taskRouter.post(
            '/review',
            adminRoleAuth,
            taskReviewAuth,
            requireAuth,
            verifyAuth,
            this.taskController.reviewTask
        );
        this.taskRouter.post('/update/position', this.taskController.updateTaskPosition);
        this.taskRouter.get('/get/personaltask/:memberId', this.taskController.getMemberPersonalTask);
        this.taskRouter.get('/get/assignedtask/:memberId', this.taskController.getMemberAssignedTask);

        //Subtask
        this.subTaskRouter.post(
            '/create',

            this.subtaskController.createSubtask
        );
        this.subTaskRouter.post(
            '/update',

            this.subtaskController.updateSubtask
        );
        this.subTaskRouter.get(
            '/allsubtask/:taskId',

            this.subtaskController.getAllSubtasks
        );
        this.subTaskRouter.get(
            '/:subtaskId',

            this.subtaskController.getSubtask
        );
        this.subTaskRouter.delete(
            '/:subtaskId',

            this.subtaskController.deleteSubtask
        );

        //Comments
        this.commentRouter.post(
            '/create',

            this.commentController.createComment
        );
        this.commentRouter.get(
            '/list/linkId',

            this.commentController.listComment
        );
        this.commentRouter.post(
            '/update',

            this.commentController.updateComment
        );
        this.commentRouter.delete(
            '/delete/:commentId',

            this.commentController.deleteComment
        );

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
