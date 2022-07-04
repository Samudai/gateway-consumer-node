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
exports.TaskController = void 0;
const axios_1 = __importDefault(require("axios"));
class TaskController {
    constructor() {
        this.createTask = (req, res) => __awaiter(this, void 0, void 0, function* () {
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
                        .send({ message: 'Something went wrong while creating task', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.updateTask = (req, res) => __awaiter(this, void 0, void 0, function* () {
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
                        .send({ message: 'Something went wrong while updating task', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.addFeedBack = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { taskId, feedback } = req.body;
                const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/task/addfeedback`, {
                    taskId: taskId,
                    feedback: feedback,
                });
                res.status(201).send({ message: 'Task Feedback Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while adding feedback to task', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getTaskForProject = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/task/alltask/${req.params.projectId}`);
                res.status(201).send({ message: 'Task Fetched Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching task for project', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getTaskById = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/task/${req.params.taskId}`);
                res.status(201).send({ message: 'Task Fetched Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching task', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.updateTaskStatus = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { taskId, status } = req.body;
                const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/task/updatestatus`, {
                    taskId: taskId,
                    status: status,
                });
                res.status(201).send({ message: 'Task Status Updated Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while updating task status', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteTask = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_PROJECT}/task/${req.params.taskId}`);
                res.status(201).send({ message: 'Task Deleted Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting task', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.TaskController = TaskController;
