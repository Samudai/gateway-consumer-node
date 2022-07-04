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
exports.ApplicantController = void 0;
const axios_1 = __importDefault(require("axios"));
class ApplicantController {
    constructor() {
        this.createApplicant = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const applicant = req.body.applicant;
                const result = yield axios_1.default.post(`${process.env.SERVICE_JOB}/applicant/create`, {
                    applicant: applicant,
                });
                res.status(201).send({ message: 'Applicant Created Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating an applicant', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getApplicant = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_JOB}/applicant/get/${req.params.applicantId}`);
                res.status(200).send({ message: 'Applicant Retrieved Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while retrieving applicants', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteApplicant = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_JOB}/applicant/delete/${req.params.applicantId}`);
                res.status(200).send({ message: 'Applicant Deleted Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while deleting an applicant',
                        error: err.response.data,
                    });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.ApplicantController = ApplicantController;
