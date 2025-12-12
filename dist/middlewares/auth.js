"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const error_1 = require("./error");
const auth = (req, _res, next) => {
    const header = req.headers['authorization'];
    if (!header)
        return next(new error_1.ApiError(401, 'Credenciais ausentes', 'UNAUTHORIZED'));
    const [type, token] = header.split(' ');
    if (type !== 'Bearer' || !token)
        return next(new error_1.ApiError(401, 'Token inválido', 'UNAUTHORIZED'));
    try {
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.JWT_SECRET);
        req.user = { id: payload.sub, email: payload.email };
        return next();
    }
    catch {
        return next(new error_1.ApiError(401, 'Token inválido ou expirado', 'UNAUTHORIZED'));
    }
};
exports.auth = auth;
