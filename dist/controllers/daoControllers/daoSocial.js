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
exports.DAOSocialController = void 0;
const axios_1 = __importDefault(require("axios"));
class DAOSocialController {
    constructor() {
        this.createSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoSocial = req.body.daoSocial;
                const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/social/create`, {
                    social: daoSocial,
                });
                return res.status(200).send({
                    message: 'DAO social created successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while creating DAO social',
                        error: err.response.data,
                    });
                }
                else {
                    return res.status(500).send({
                        message: 'Internal server error',
                        error: JSON.stringify(err),
                    });
                }
            }
        });
        this.getSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoId = req.params.daoId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_DAO}/social/list/${daoId}`);
                return res.status(200).send({
                    message: 'DAO social fetched successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while fetching DAO social',
                        error: err.response.data,
                    });
                }
                else {
                    return res.status(500).send({
                        message: 'Internal server error',
                        error: JSON.stringify(err),
                    });
                }
            }
        });
        this.updateSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoSocial = req.body.daoSocial;
                const result = yield axios_1.default.put(`${process.env.SERVICE_DAO}/social/update`, {
                    social: daoSocial,
                });
                return res.status(200).send({
                    message: 'DAO social updated successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while updating DAO social',
                        error: err.response.data,
                    });
                }
                else {
                    return res.status(500).send({
                        message: 'Internal server error',
                        error: JSON.stringify(err),
                    });
                }
            }
        });
        this.deleteSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoId = req.params.daoId;
                const socialId = req.params.socialId;
                const result = yield axios_1.default.delete(`${process.env.SERVICE_DAO}/social/delete/${daoId}/${socialId}`);
                return res.status(200).send({
                    message: 'DAO social deleted successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while deleting DAO social',
                        error: err.response.data,
                    });
                }
                else {
                    return res.status(500).send({
                        message: 'Internal server error',
                        error: JSON.stringify(err),
                    });
                }
            }
        });
    }
}
exports.DAOSocialController = DAOSocialController;
