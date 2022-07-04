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
exports.AccessRoleController = void 0;
const axios_1 = __importDefault(require("axios"));
class AccessRoleController {
    constructor() {
        this.createAccessRole = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const accessRoles = req.body.accessRoles;
                const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/access/create`, {
                    accessRoles,
                });
                return res.status(201).send({
                    message: 'Access role created successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while creating an access role', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getAccessForGuild = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const guildId = req.params.guildId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_AMS}/access/getall/${guildId}`);
                return res.status(200).send({
                    message: 'Access roles fetched successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching access roles', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getAccessRoleById = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const accessRoleId = req.params.roleId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_AMS}/access/${accessRoleId}`);
                return res.status(200).send({
                    message: 'Access role fetched successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while fetching an access role', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.updateAccessRole = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const accessRoles = req.body.accessRoles;
                const result = yield axios_1.default.post(`${process.env.SERVICE_AMS}/access/update/${req.params.guildId}`, {
                    accessRoles,
                });
                return res.status(201).send({
                    message: 'Access role updated successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while updating an access role', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteAccessRole = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_AMS}/access/delete/${req.params.guild}/${req.params.roleId}`);
                return res.status(200).send({
                    message: 'Access role deleted successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting an access role', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.deleteAccessForGuild = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield axios_1.default.delete(`${process.env.SERVICE_AMS}/access/deleteall/${req.params.guildId}`);
                return res.status(200).send({
                    message: 'Access roles deleted successfully',
                    data: result.data.data,
                });
            }
            catch (err) {
                if (err.response) {
                    return res
                        .status(err.response.status)
                        .send({ message: 'Something went wrong while deleting access roles', error: err.response.data });
                }
                else {
                    return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
                }
            }
        });
        this.getDiscordRoleForGuild = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const guildId = req.params.guildId;
                const result = yield axios_1.default.get(`${process.env.SERVICE_DISCORD}/discord/getroles/${guildId}`);
                res.status(200).json({ message: 'Access retrieved successfully', data: result.data.data });
            }
            catch (err) {
                if (err.response) {
                    return res.status(500).send({
                        message: 'Error while getting discord roles',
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
exports.AccessRoleController = AccessRoleController;
