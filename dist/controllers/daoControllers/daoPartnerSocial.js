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
exports.DAOPartnerSocialController = void 0;
const axios_1 = __importDefault(require("axios"));
class DAOPartnerSocialController {
    constructor() {
        this.createPartnerSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const partnerSocial = req.body.partnerSocial;
                const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/partner_social/create`, {
                    partnerSocial: partnerSocial,
                });
                return res.status(200).send({
                    message: 'DAO partner social created successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while creating DAO partner social',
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
        this.getPartnerSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoId = req.params.daoId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_DAO}/partner_social/list/${daoId}`);
                return res.status(200).send({
                    message: 'DAO partner social fetched successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while fetching DAO partner social',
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
        this.updatePartnerSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const partnerSocial = req.body.partnerSocial;
                const result = yield axios_1.default.put(`${process.env.SERVICE_DAO}/partner_social/update`, {
                    partnerSocial: partnerSocial,
                });
                return res.status(200).send({
                    message: 'DAO partner social updated successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while updating DAO partner social',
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
        this.deletePartnerSocial = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const partnerSocialId = req.params.partnerSocialId;
                const daoId = req.params.daoId;
                const result = yield axios_1.default.delete(`${process.env.SERVICE_DAO}/partner_social/delete/${daoId}/${partnerSocialId}`);
                return res.status(200).send({
                    message: 'DAO partner social deleted successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res.status(err.response.status).send({
                        message: 'Something went wrong while deleting DAO partner social',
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
exports.DAOPartnerSocialController = DAOPartnerSocialController;
