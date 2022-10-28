import express, { Express, Router } from 'express';
import { CommentsController } from '../../controllers/projectController/comments';
import { ProjectController } from '../../controllers/projectController/project';
import { SubTaskController } from '../../controllers/projectController/subtask';
import { TaskController } from '../../controllers/projectController/task';
import { TaskFormResponseController } from '../../controllers/projectController/taskFormResponse';
import { manageProjectAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { UpdateController } from '../../controllers/projectController/updatesTaskAndTaskResponse';
import { projectManageAccess, projectViewAccess, taskCreateAccess } from '../../middlewares/ProjectRoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { taskReviewAuth } from '../../middlewares/taskAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class ProjectManagementRouter {
    app: Express;
    private projectRouter: Router;
    private taskRouter: Router;
    private subTaskRouter: Router;
    private commentRouter: Router;
    private taskFormResponseRouter: Router;
    private updateRouter: Router;

    private projectController: ProjectController;
    private taskController: TaskController;
    private subtaskController: SubTaskController;
    private commentController: CommentsController;
    private taskFormResponseController: TaskFormResponseController;
    private updateController: UpdateController;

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

        this.updateRouter = express.Router();
        this.updateController = new UpdateController();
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
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProject
        );
        this.projectRouter.get('/getall', viewAccess, requireAuth, verifyAuth, this.projectController.getAllProjects);
        this.projectRouter.get(
            '/:projectId',
            projectViewAccess,
            requireAuth,
            verifyAuth,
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
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.projectController.deleteProject
        );
        this.projectRouter.delete(
            '/link/github',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.projectController.deleteProject
        );
        this.projectRouter.get(
            '/contributor/:projectId',
            // projectViewAccess,
            requireAuth,
            verifyAuth,
            this.projectController.getContributorByProjectId
        );
        this.projectRouter.post(
            '/update/columns',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProjectColumn
        );
        this.projectRouter.post(
            '/update/status',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProjectCompleted
        );
        this.projectRouter.post(
            '/update/visibility',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.projectController.updateProjectVisibility
        );
        this.projectRouter.get('/get/workprogress/:daoId', this.projectController.getWorkprogressForDAO);
        this.projectRouter.get('/invite/access/:inviteCode/:memberId', this.projectController.addInviteForProject);
        this.projectRouter.post('/get/investment/:daoId', this.projectController.addInviteForProject);
        this.projectRouter.post('/update/pinned', this.projectController.updatePinnedProject);

        //Tags
        this.projectRouter.get('/list/tags', requireAuth, verifyAuth, this.projectController.listTags);

        //Task
        this.taskRouter.post('/create', taskCreateAccess, requireAuth, verifyAuth, this.taskController.createTask);
        this.taskRouter.post('/update', projectManageAccess, requireAuth, verifyAuth, this.taskController.updateTask);
        this.taskRouter.post('/feedback', requireAuth, verifyAuth, this.taskController.addFeedBack);
        this.taskRouter.get(
            '/alltask/:projectId',
            // projectViewAccess,
            // requireAuth,
            // verifyAuth,
            this.taskController.getTaskForProject
        );
        this.taskRouter.get('/:taskId', projectViewAccess, requireAuth, verifyAuth, this.taskController.getTaskById);
        this.taskRouter.delete(
            '/:taskId',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.taskController.deleteTask
        );
        this.taskRouter.post('/assign', projectManageAccess, requireAuth, verifyAuth, this.taskController.assignTask);
        this.taskRouter.post('/update/column', requireAuth, verifyAuth, this.taskController.updateTaskColumn);
        this.taskRouter.post('/update/column/bulk', requireAuth, verifyAuth, this.taskController.updateColumnBulk);
        this.taskRouter.post('/review', taskReviewAuth, requireAuth, verifyAuth, this.taskController.reviewTask);
        this.taskRouter.post('/update/position', requireAuth, verifyAuth, this.taskController.updateTaskPosition);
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
        this.subTaskRouter.post('/update/status', this.subtaskController.updateSubtaskStatus);

        //Comments
        this.commentRouter.post('/create', requireAuth, verifyAuth, this.commentController.createComment);
        this.commentRouter.get('/list/linkId', requireAuth, verifyAuth, this.commentController.listComment);
        this.commentRouter.post('/update', requireAuth, verifyAuth, this.commentController.updateComment);
        this.commentRouter.delete('/delete/:commentId', requireAuth, verifyAuth, this.commentController.deleteComment);

        //Task Form Response
        this.taskFormResponseRouter.post(
            '/create',
            requireAuth,
            verifyAuth,
            this.taskFormResponseController.createTaskFormResponse
        );
        this.taskFormResponseRouter.get(
            '/get/project/:projectId',
            requireAuth,
            verifyAuth,
            this.taskFormResponseController.getAllResponseForProject
        );
        this.taskFormResponseRouter.get('/get/:responseId', this.taskFormResponseController.getTaskFormResponse);
        this.taskFormResponseRouter.post(
            '/update/column',
            requireAuth,
            verifyAuth,
            this.taskFormResponseController.updateTaskFormResponseColumn
        );
        this.taskFormResponseRouter.post(
            '/update/position',
            requireAuth,
            verifyAuth,
            this.taskFormResponseController.updateTaskFormResponsePosition
        );
        this.taskFormResponseRouter.post(
            '/update/column/bulk',
            requireAuth,
            verifyAuth,
            this.taskFormResponseController.updateTaskFormResponseColumnBulk
        );
        this.taskFormResponseRouter.post(
            '/update/discussion',
            requireAuth,
            verifyAuth,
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

        //Combined update endpoints for task and task response forms
        this.updateRouter.post(
            '/column',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.updateController.updateColumn
        );
        this.updateRouter.post(
            '/column/bulk',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.updateController.updateColumnBulk
        );
        this.updateRouter.post(
            '/position',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.updateController.updatePosition
        );

        //Adding the router to the app
        this.app.use('/api/project', this.projectRouter);
        this.app.use('/api/task', this.taskRouter);
        this.app.use('/api/subtask', this.subTaskRouter);
        this.app.use('/api/comment', this.commentRouter);
        this.app.use('/api/taskformresponse', this.taskFormResponseRouter);
        this.app.use('/api/update', this.updateRouter);
    };
}
