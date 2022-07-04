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
exports.ProjectRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const router = express_1.default.Router();
exports.ProjectRouter = router;
/**
 * @api {post} /create Create a new project
 * @apiName CreateProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Create a new project
 */
router.post('/api/project/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const project = req.body.project;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/project/create`, {
            project: project,
        });
        res.status(201).send({ message: 'Project Created Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while creating a project', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {post} /update/:projectId Update a project
 * @apiName UpdateProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Update a project
 */
router.post('/api/project/update/:projectId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const project = req.body.project;
        const result = yield axios_1.default.post(`${process.env.SERVICE_PROJECT}/project/update/${req.params.projectId}`, {
            project: project,
        });
        res.status(201).send({ message: 'Project Updated Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while updating a project', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /getall/:guildId Get all projects
 * @apiName GetAllProjects
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Get all projects
 */
router.get('/api/project/getall/', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/project/getall`);
        console.log(result);
        res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching projects', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /get/:projectId Get a project
 * @apiName GetProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Get a project
 */
router.get('/api/project/:projectId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectId = req.params.projectId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/project/${projectId}`);
        res.status(200).send({ message: 'Project fetched successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching project', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.get('/api/project/getall/:guildId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const guildId = req.params.guildId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_PROJECT}/project/listbyguildid/${guildId}`);
        res.status(200).send({ message: 'Projects fetched successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching projects', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
/**
 * @api {get} /:projectId Delete a project
 * @apiName DeleteProject
 * @apiGroup Project
 * @apiVersion 1.0.0
 * @apiDescription Delete a project
 */
router.delete('/api/project/:projectId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const projectId = req.params.projectId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_PROJECT}/project/${projectId}`);
        res.status(200).send({ message: 'Project deleted successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while deleting a project', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
