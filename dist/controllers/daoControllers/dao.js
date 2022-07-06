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
exports.DAOProfileController = void 0;
const axios_1 = __importDefault(require("axios"));
class DAOProfileController {
    constructor() {
        this.createDaoProfile = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoProfile = req.body.daoProfile;
                const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/dao/create`, {
                    dao: daoProfile,
                });
                return res.status(200).send({
                    message: 'DAO created successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating a dao', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getDaoProfile = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoId = req.params.daoId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_DAO}/dao/${daoId}`);
                return res.status(200).send({
                    message: 'DAO fetched successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching a dao', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.updateDaoProfile = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoProfile = req.body.daoProfile;
                console.log(daoProfile);
                const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/dao/update`, {
                    dao: daoProfile,
                });
                return res.status(201).send({
                    message: 'DAO updated successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while updating a dao', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.DAOProfileController = DAOProfileController;
