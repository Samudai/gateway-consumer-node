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
exports.ProjectAccessController = void 0;
const axios_1 = __importDefault(require("axios"));
class ProjectAccessController {
    constructor() {
        this.createProjectAccess = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const projectAccess = req.body.projectAccess;
                const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/projectaccess/create`, {
                    projectAccess,
                });
                return res.status(201).send({
                    message: 'Project access created successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating a project access', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getProjectAccessForId = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const projectId = req.params.projectId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_AMS}/projectaccess/get/${projectId}`);
                return res.status(200).send({
                    message: 'Project access fetched successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching a project access', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.updateProjectAccess = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const projectAccess = req.body.projectAccess;
                const result = yield axios_1.default.put(`${process.env.SERVICE_AMS}/projectaccess/update/${projectAccess.project_id}`, {
                    projectAccess,
                });
                return res.status(200).send({
                    message: 'Project access updated successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while updating a project access', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteProjectAccess = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const projectId = req.params.projectId;
                const result = yield axios_1.default.delete(`${process.env.SERVICE_AMS}/projectaccess/delete/${projectId}`);
                return res.status(200).send({
                    message: 'Project access deleted successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting a project access', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.ProjectAccessController = ProjectAccessController;
