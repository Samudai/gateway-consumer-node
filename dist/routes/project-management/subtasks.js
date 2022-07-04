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
exports.SubTaskRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const router = express_1.default.Router();
exports.SubTaskRouter = router;
/**
 * @api {post} /create Create a new subtask
 * @apiName CreateSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Create a new subtask
 */
router.post('/api/subtask/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const subtask = req.body.subtask;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/subtask/create`, {
            subtask: subtask,
        });
        res.status(201).send({ message: 'SubTask Created Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while creating subtask', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {post} /update/:subtaskId Update a subtask
 * @apiName UpdateSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Update a subtask
 */
router.post('/api/subtask/update/:subtaskId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const subtask = req.body.subtask;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/subtask/update/${req.params.subtaskId}`, {
            subtask: subtask,
        });
        res.status(201).send({ message: 'SubTask Updated Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while updating subtask', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /allsubtask/:taskid Get all subtasks of a task
 * @apiName GetAllSubTasks
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Get all subtasks of a task
 */
router.get('/api/subtask/allsubtask/:taskId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.taskId}`);
        res.status(200).send({ message: 'SubTasks fetched successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching subtasks', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /subtask/:subtaskId Get a subtask
 * @apiName GetSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Get a subtask
 */
router.get('/api/subtask/:subtaskId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const subtaskId = req.params.subtaskId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);
        res.status(200).send({ message: 'SubTask fetched successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching subtask', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {delete} /subtask/:subtaskId Delete a sub task
 * @apiName DeleteSubTask
 * @apiGroup SubTask
 * @apiVersion 1.0.0
 * @apiDescription Delete a sub task
 */
router.delete('/api/subtask/:subtaskId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const subtaskId = req.params.subtaskId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_PROJECT}/subtask/${subtaskId}`);
        res.status(200).send({ message: 'SubTask deleted successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while deleting a subtask', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
