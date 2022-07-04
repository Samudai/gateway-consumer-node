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
exports.SubTaskController = void 0;
const axios_1 = __importDefault(require("axios"));
class SubTaskController {
    constructor() {
        this.createSubtask = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const subtask = req.body.subtask;
                const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/subtask/create`, {
                    subtask: subtask,
                });
                res.status(201).send({ message: 'Subtask Created Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating subtask', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.updateSubtask = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const subtask = req.body.subtask;
                const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/subtask/update/${req.params.subtaskId}`, {
                    subtask: subtask,
                });
                res.status(201).send({ message: 'Subtask Updated Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while updating subtask', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getAllSubtasks = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/subtask/allsubtask/${req.params.taskId}`);
                res.status(201).send({ message: 'Subtasks fetched successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching subtasks', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getSubtask = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/subtask/${req.params.subtaskId}`);
                res.status(201).send({ message: 'Subtask fetched successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching subtask', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteSubtask = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_PROJECT}/subtask/${req.params.subtaskId}`);
                res.status(201).send({ message: 'Subtask deleted successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting subtask', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.SubTaskController = SubTaskController;
