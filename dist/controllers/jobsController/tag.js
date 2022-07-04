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
exports.TagController = void 0;
const axios_1 = __importDefault(require("axios"));
class TagController {
    constructor() {
        this.createTag = (req, res) => __awaiter(this, void 0, void 0, function* () {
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
                        .send({ message: 'Something went wrong while creating a tag', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getTagList = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.get(`${process.env.SERVICE_JOB}/tag/list`);
                res.status(200).send({ message: 'Tag Retrieved Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while retrieving tags', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteTag = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_JOB}/tag/delete/${req.params.tagId}`);
                res.status(200).send({ message: 'Tag Deleted Successfully', data: result.data });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting a tag', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
    }
}
exports.TagController = TagController;
