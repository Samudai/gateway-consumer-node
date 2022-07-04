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
exports.JobsProfileController = void 0;
const axios_1 = __importDefault(require("axios"));
class JobsProfileController {
    constructor() {
        this.createJobProfile = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const jobProfile = req.body.jobProfile;
                const result = yield axios_1.default.post(`${process.env.SERVICE_JOB}/profile/create`, {
                    jobProfile: jobProfile,
                });
                res.status(201).send({ message: 'Job Profile Created Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating a job profile', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getJobProfileList = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_JOB}/profile/list`);
                res.status(200).send({ message: 'Job Profile Retrieved Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while retrieving job profiles', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteJobProfile = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_JOB}/profile/delete/${req.params.jobProfileId}`);
                res.status(200).send({ message: 'Job Profile Deleted Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting a job profile', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.JobsProfileController = JobsProfileController;
