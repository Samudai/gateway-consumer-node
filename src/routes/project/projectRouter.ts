import express, { Express, Router } from 'express';
import { CommentsController } from '../../controllers/projectController/comments';
import { ProjectController } from '../../controllers/projectController/project';
import { SubTaskController } from '../../controllers/projectController/subtask';
import { TaskController } from '../../controllers/projectController/task';
import { TaskFormResponseController } from '../../controllers/projectController/taskFormResponse';
import { manageProjectAccess, memberProjectViewAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { projectManageAccess, projectViewAccess, taskCreateAccess } from '../../middlewares/ProjectRoleAuth';
import { requireAuth } from '../../middlewares/requireAuth';
import { taskAccessAuth, taskFormResponseAccessAuth } from '../../middlewares/taskAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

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

        this.projectRouter.get('/getall/:linkId', requireAuth, verifyAuth, this.projectController.getByLinkId);

        this.projectRouter.post(
            '/get/bymemberdao',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.projectController.getProjectByMemberDAO
        );
        this.projectRouter.post(
            '/get/bymember',
            memberProjectViewAccess,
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
        this.projectRouter.get(
            '/contributor/:projectId',
            projectViewAccess,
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
        this.projectRouter.get(
            '/invite/access/:inviteCode/:memberId',
            requireAuth,
            verifyAuth,
            this.projectController.addInviteForProject
        );
        this.projectRouter.get(
            '/get/investment/:daoId',
            requireAuth,
            verifyAuth,
            this.projectController.getInvestmentProjectForDAO
        );
        this.projectRouter.post('/update/pinned', requireAuth, verifyAuth, this.projectController.updatePinnedProject);

        //Tags
        this.projectRouter.get('/list/tags', requireAuth, verifyAuth, this.projectController.listTags);

        //Task
        this.taskRouter.post('/create', taskCreateAccess, requireAuth, verifyAuth, this.taskController.createTask);
        this.taskRouter.post('/update', projectManageAccess, requireAuth, verifyAuth, this.taskController.updateTask);
        this.taskRouter.post('/feedback', requireAuth, verifyAuth, this.taskController.addFeedBack);
        this.taskRouter.get(
            '/alltask/:projectId',
            // projectViewAccess,
            requireAuth,
            verifyAuth,
            this.taskController.getTaskForProject
        );
        this.taskRouter.get('/:taskId', projectViewAccess, requireAuth, verifyAuth, this.taskController.getTaskById);
        this.taskRouter.delete(
            '/delete/:taskId',
            projectManageAccess,
            requireAuth,
            verifyAuth,
            this.taskController.deleteTask
        );
        this.taskRouter.post('/assign', projectManageAccess, requireAuth, verifyAuth, this.taskController.assignTask);
        this.taskRouter.post(
            '/update/column',
            taskAccessAuth,
            requireAuth,
            verifyAuth,
            this.taskController.updateTaskColumn
        );
        this.taskRouter.post('/update/column/bulk', requireAuth, verifyAuth, this.taskController.updateColumnBulk);

        // this.taskRouter.post('/review', taskReviewAuth, requireAuth, verifyAuth, this.taskController.reviewTask);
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
        this.taskRouter.post('/update/vcstatus', requireAuth, verifyAuth, this.taskController.updateVCClaimStatus);
        this.taskRouter.post(
            '/update/payment',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.taskController.updateTaskPaymentStatus
        );
        this.taskRouter.post(
            '/update/payout',
            manageProjectAccess,
            requireAuth,
            verifyAuth,
            this.taskController.updatePayout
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
            taskFormResponseAccessAuth,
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
        this.taskFormResponseRouter.get(
            '/byformresponse/:formResponseId',
            requireAuth,
            verifyAuth,
            this.taskFormResponseController.getTaskFormResponsebyFormResponseId
        );

        //Adding the router to the app
        this.app.use('/api/project', this.projectRouter);
        this.app.use('/api/task', this.taskRouter);
        this.app.use('/api/subtask', this.subTaskRouter);
        this.app.use('/api/comment', this.commentRouter);
        this.app.use('/api/taskformresponse', this.taskFormResponseRouter);
    };
}
