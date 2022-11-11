import express, { Express, Router } from 'express';
import { CommentsController } from '../../controllers/projectController/comments';
import { ProjectController } from '../../controllers/projectController/project';
import { SubTaskController } from '../../controllers/projectController/subtask';
import { TaskController } from '../../controllers/projectController/task';
import { TaskFormResponseController } from '../../controllers/projectController/taskFormResponse';
import { manageProjectAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { projectManageAccess, projectViewAccess, taskCreateAccess } from '../../middlewares/ProjectRoleAuth';
// import { requireAuth } from '../../middlewares/requireAuth';
import { taskAccessAuth } from '../../middlewares/taskAuth';
// import { verifyAuth } from '../../middlewares/verifyAuth';
import {requireVerifyAuth} from '../../helper/injectionHelper'

export class ProjectManagementRouter {
    app: Express;
    private projectRouter: Router;
    private taskRouter: Router;
    private subTaskRouter: Router;
    private commentRouter: Router;
    private taskFormResponseRouter: Router;

    private projectController: ProjectController;
    private taskController: TaskController;
    private subtaskController: SubTaskController;
    private commentController: CommentsController;
    private taskFormResponseController: TaskFormResponseController;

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

        this.taskFormResponseRouter = express.Router();
        this.taskFormResponseController = new TaskFormResponseController();
    }

    projectManagementRouter = () => {
        //Project
        this.projectRouter.post(
            '/create',
            manageProjectAccess,
            this.projectController.createProject
        );
        this.projectRouter.post(
            '/update',
            projectManageAccess,
            this.projectController.updateProject
        );
        this.projectRouter.get('/getall', viewAccess, this.projectController.getAllProjects);
        this.projectRouter.get(
            '/:projectId',
            projectViewAccess,
            this.projectController.getProjectById
        );

        this.projectRouter.get(
            '/getall/:linkId',
            viewAccess,
            this.projectController.getByLinkId
        );

        this.projectRouter.post(
            '/get/bymember',
            viewAccess,
            this.projectController.getProjectByMember
        );
        this.projectRouter.delete(
            '/delete/:projectId',
            projectManageAccess,
            this.projectController.deleteProject
        );
        this.projectRouter.delete(
            '/link/github',
            projectManageAccess,
            this.projectController.deleteProject
        );
        this.projectRouter.get(
            '/contributor/:projectId',
            projectViewAccess,
            this.projectController.getContributorByProjectId
        );
        this.projectRouter.post(
            '/update/columns',
            projectManageAccess,
            this.projectController.updateProjectColumn
        );
        this.projectRouter.post(
            '/update/status',
            projectManageAccess,
            this.projectController.updateProjectCompleted
        );
        this.projectRouter.post(
            '/update/visibility',
            projectManageAccess,
            this.projectController.updateProjectVisibility
        );
        this.projectRouter.get('/get/workprogress/:daoId', this.projectController.getWorkprogressForDAO);
        this.projectRouter.get('/invite/access/:inviteCode/:memberId', this.projectController.addInviteForProject);
        this.projectRouter.post('/get/investment/:daoId', this.projectController.addInviteForProject);
        this.projectRouter.post('/update/pinned', this.projectController.updatePinnedProject);

        //Tags
        this.projectRouter.get('/list/tags', requireVerifyAuth, this.projectController.listTags);

        //Task
        this.taskRouter.post('/create', taskCreateAccess, this.taskController.createTask);
        this.taskRouter.post('/update', projectManageAccess, this.taskController.updateTask);
        this.taskRouter.post('/feedback', requireVerifyAuth, this.taskController.addFeedBack);
        this.taskRouter.get(
            '/alltask/:projectId',
            // projectViewAccess,
            requireVerifyAuth,
            this.taskController.getTaskForProject
        );
        this.taskRouter.get('/:taskId', projectViewAccess,  this.taskController.getTaskById);
        this.taskRouter.delete(
            '/:taskId',
            projectManageAccess,
            this.taskController.deleteTask
        );
        this.taskRouter.post('/assign', projectManageAccess, this.taskController.assignTask);
        this.taskRouter.post(
            '/update/column',
            taskAccessAuth,
            this.taskController.updateTaskColumn
        );
        this.taskRouter.post('/update/column/bulk',requireVerifyAuth, this.taskController.updateColumnBulk);

        // this.taskRouter.post('/review', taskReviewAuth, requireAuth, verifyAuth, this.taskController.reviewTask);
        this.taskRouter.post('/update/position', requireVerifyAuth, this.taskController.updateTaskPosition);
        this.taskRouter.get(
            '/get/personaltask/:memberId',
            requireVerifyAuth,
            this.taskController.getMemberPersonalTask
        );
        this.taskRouter.get(
            '/get/assignedtask/:memberId',
            requireVerifyAuth,
            this.taskController.getMemberAssignedTask
        );
        this.taskRouter.post('/update/vcstatus', requireVerifyAuth, this.taskController.updateVCClaimStatus);
        this.taskRouter.post(
            '/update/payment',
            manageProjectAccess,
            this.taskController.updateTaskPaymentStatus
        );

        //Subtask
        this.subTaskRouter.post('/create', requireVerifyAuth, this.subtaskController.createSubtask);
        this.subTaskRouter.post('/update', requireVerifyAuth, this.subtaskController.updateSubtask);
        this.subTaskRouter.get('/allsubtask/:taskId', requireVerifyAuth, this.subtaskController.getAllSubtasks);
        this.subTaskRouter.get('/:subtaskId', requireVerifyAuth, this.subtaskController.getSubtask);
        this.subTaskRouter.delete('/:subtaskId', requireVerifyAuth, this.subtaskController.deleteSubtask);
        this.subTaskRouter.post('/update/status', this.subtaskController.updateSubtaskStatus);

        //Comments
        this.commentRouter.post('/create', requireVerifyAuth, this.commentController.createComment);
        this.commentRouter.get('/list/linkId', requireVerifyAuth, this.commentController.listComment);
        this.commentRouter.post('/update', requireVerifyAuth, this.commentController.updateComment);
        this.commentRouter.delete('/delete/:commentId', requireVerifyAuth, this.commentController.deleteComment);

        //Task Form Response
        this.taskFormResponseRouter.post(
            '/create',
            requireVerifyAuth,
            this.taskFormResponseController.createTaskFormResponse
        );
        this.taskFormResponseRouter.get(
            '/get/project/:projectId',
            requireVerifyAuth,
            this.taskFormResponseController.getAllResponseForProject
        );
        this.taskFormResponseRouter.get('/get/:responseId', this.taskFormResponseController.getTaskFormResponse);
        this.taskFormResponseRouter.post(
            '/update/column',
            requireVerifyAuth,
            this.taskFormResponseController.updateTaskFormResponseColumn
        );
        this.taskFormResponseRouter.post(
            '/update/position',
            requireVerifyAuth,
            this.taskFormResponseController.updateTaskFormResponsePosition
        );
        this.taskFormResponseRouter.post(
            '/update/column/bulk',
            requireVerifyAuth,
            this.taskFormResponseController.updateTaskFormResponseColumnBulk
        );
        this.taskFormResponseRouter.post(
            '/update/discussion',
            requireVerifyAuth,
            this.taskFormResponseController.updateTaskFormResponseDiscussion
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
        this.app.use('/api/taskformresponse', this.taskFormResponseRouter);
    };
}
