"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = void 0;
const authError_1 = require("../errors/authError");
const requireAuth = (req, res, next) => {
    const jwt = req.cookies.jwt;
    if (!jwt) {
        throw new authError_1.NotAuthorisedError('Token not provided');
    }
    next();
};
exports.requireAuth = requireAuth;
