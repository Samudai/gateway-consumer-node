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
exports.daoroleRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const router = express_1.default.Router();
exports.daoroleRouter = router;
router.post('/api/daorole/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const daoRole = req.body;
        const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/role/create`, { daoRole });
        return res.status(200).send({
            message: 'DAO role created successfully',
            data: result.data,
        });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while creating a dao role', error: err.response.data });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.get('/api/daorole/:daoId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const daoId = req.params.daoId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_DAO}/role/list/${daoId}`);
        return res.status(200).send({
            message: 'DAO role fetched successfully',
            data: result.data,
        });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching a dao role', error: err.response.data });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.delete('/api/daorole/:daoId/:roleId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const daoId = req.params.daoId;
        const roleId = req.params.roleId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_DAO}/role/delete/${daoId}/${roleId}`);
        return res.status(200).send({
            message: 'DAO role deleted successfully',
            data: result.data,
        });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while deleting a dao role', error: err.response.data });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
