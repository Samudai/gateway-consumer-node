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
exports.daopartnerRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const router = express_1.default.Router();
exports.daopartnerRouter = router;
router.post('/api/daopartner/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const daoPartnerProfile = req.body;
        const result = yield axios_1.default.post(`${process.env.SERVICE_DAO}/partner/create`, { daoPartnerProfile });
        return res.status(200).send({
            message: 'DAOPartner created successfully',
            data: result.data,
        });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while creating a daopartner', error: err.response.data });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.get('/api/daopartner/:daoId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const daoId = req.params.daoId;
        const result = yield axios_1.default.get(`${process.env.SERVICE_DAO}/partner/list/${daoId}`);
        return res.status(200).send({
            message: 'DAOPartner fetched successfully',
            data: result.data,
        });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while fetching a daopartner', error: err.response.data });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.delete('/api/daopartner/:daoId/:partnerId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const daoId = req.params.daoId;
        const partnerId = req.params.partnerId;
        const result = yield axios_1.default.delete(`${process.env.SERVICE_DAO}/partner/delete/${daoId}/${partnerId}`);
        return res.status(200).send({
            message: 'DAOPartner deleted successfully',
            data: result.data,
        });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while deleting a daopartner', error: err.response.data });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
