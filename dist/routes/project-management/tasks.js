"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const router = express_1.default.Router();
exports.TaskRouter = router;
/**
 * @api {post} /create Create a new task
 * @apiName CreateTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Create a new task
 */
router.post('/api/task/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const task = req.body.task;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/task/create`, {
            task: task,
        });
        res.status(201).send({ message: 'Task Created Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while creating task', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {post} /update/:taskId Update a task
 * @apiName UpdateTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Update a task
 */
router.post('/api/task/update/:taskId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const task = req.body.task;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/task/update/${req.params.taskId}`, {
            task: task,
        });
        res.status(201).send({ message: 'Task Updated Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while updating task', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {post} /feedback Add a feedback to a task
 * @apiName AddFeedback
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Add a feedback to a task
 */
router.post('/api/task/feedback', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { taskId, feedback } = req.body;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/task/addfeedback`, {
            task_id: taskId,
            feedback: feedback,
        });
        res.status(201).send({ message: 'Feedback Added Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(err.response.status).send({ message: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error' });
        }
    }
}));
/**
 * @api {get} /alltask/:projectId Get all tasks
 * @apiName GetAllTasks
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Get all tasks
 */
router.get('/api/task/alltask/:projectId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);
        res.status(200).send({ message: 'All Tasks Fetched Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching all tasks', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /task/:taskId Get a task
 * @apiName GetTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Get a task
 */
router.get('/api/task/:taskId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const taskId = req.params.taskId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/task/${taskId}`);
        res.status(200).send({ message: 'Task Fetched Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetchings task', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {post} /task/updatestatus Updates the status of the task
 * @apiName UpdateTaskStatus
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Updates the status of the task
 */
router.post('/api/task/updatestatus', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { taskId, status } = req.body;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
            task_id: taskId,
            status: status,
        });
        res.status(201).send({ message: 'Task Status Updated Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while updating tash status', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {delete} /task/:taskId Delete a task
 * @apiName DeleteTask
 * @apiGroup Task
 * @apiVersion 1.0.0
 * @apiDescription Delete a task
 */
router.delete('/api/task/:taskId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const taskId = req.params.taskId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_PROJECT}/task/${taskId}`);
        res.status(200).send({ message: 'Task Deleted Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while deleting task', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
