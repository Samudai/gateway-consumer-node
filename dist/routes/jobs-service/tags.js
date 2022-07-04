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
exports.tagRouter = void 0;
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const router = express_1.default.Router();
exports.tagRouter = router;
router.post('/api/tag/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const tag = req.body.tag;
        const result = yield axios_1.default.post(`${process.env.SERVICE_JOB}/tag/create`, {
            tag: tag,
        });
        res.status(201).send({ message: 'Tag Created Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while creating a tag', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.get('/api/tag/list', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield axios_1.default.get(`${process.env.SERVICE_JOB}/tag/list`);
        res.status(200).send({ message: 'Tag Retrieved Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while retrieving tags', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
router.delete('/api/tag/delete/:tagId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield axios_1.default.delete(`${process.env.SERVICE_JOB}/tag/delete/${req.params.tagId}`);
        res.status(200).send({ message: 'Tag Deleted Successfully', data: result.data });
    }
    catch (err) {
        if (err.response) {
            return res
                .status(err.response.status)
                .send({ message: 'Something went wrong while deleting a tag', error: err.response.data.message });
        }
        else {
            return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
        }
    }
}));
