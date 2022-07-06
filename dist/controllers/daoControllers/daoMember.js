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
exports.DAOMemberController = void 0;
const axios_1 = __importDefault(require("axios"));
class DAOMemberController {
    constructor() {
        this.createDaoMember = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoMember = req.body.daoMember;
                console.log(daoMember);
                const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/member/create`, {
                    member: daoMember,
                });
                return res.status(200).send({
                    message: 'DAO member created successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating a dao member', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getDaoMember = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoId = req.params.daoId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_DAO}/member/list/${daoId}`);
                return res.status(200).send({
                    message: 'DAO member fetched successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching a dao member', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteDaoMember = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const daoId = req.params.daoId;
                const memberId = req.params.memberId;
                const result = yield axios_1.default.delete(`${process.env.SERVICE_DAO}/member/delete/${daoId}/${memberId}`);
                return res.status(200).send({
                    message: 'DAO member deleted successfully',
                    data: result.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting a dao member', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.DAOMemberController = DAOMemberController;
