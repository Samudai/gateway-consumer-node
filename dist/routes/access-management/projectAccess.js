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
exports.projectAccessRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const router = express_1.default.Router();
exports.projectAccessRouter = router;
router.post('/api/projectaccess/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectAccess = req.body.projectAccess;
        const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/projectaccess/create`, { projectAccess });
        res.status(200).json({ message: 'Project access created successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while creating project access',
                error: err.response.data.error,
            });
        }
        else if (err.request) {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err.request),
            });
        }
    }
}));
router.get('/api/projectaccess/get/:projectId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectId = req.params.projectId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_AMS}/projectaccess/get/${projectId}`);
        res.status(200).json({ message: 'Project access retrieved successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while getting project access',
                error: err.response.data.error,
            });
        }
        else if (err.request) {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err.request),
            });
        }
    }
}));
router.post('/api/projectaccess/update', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectAccess = req.body.projectAccess;
        const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/projectaccess/update/${projectAccess.project_id}`, {
            projectAccess,
        });
        res.status(200).json({ message: 'Project access updated successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while updating project access',
                error: err.response.data.error,
            });
        }
        else if (err.request) {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err.request),
            });
        }
    }
}));
router.delete('/api/projectaccess/delete/:projectId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectId = req.params.projectId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_AMS}/projectaccess/delete/${projectId}`);
        res.status(200).json({ message: 'Project access deleted successfully', data: result.data.data });
    }
    catch (err) {
        if (err.response) {
            return res.status(500).send({
                message: 'Error while deleting project access',
                error: err.response.data.error,
            });
        }
        else if (err.request) {
            return res.status(500).send({
                message: 'Error while requesting data',
                error: JSON.stringify(err.request),
            });
        }
    }
}));
