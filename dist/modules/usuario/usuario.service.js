"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usuarioService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const usuario_repository_1 = require("./usuario.repository");
const error_1 = require("../../middlewares/error");
const env_1 = require("../../config/env");
exports.usuarioService = {
    async register(email, senha) {
        const exists = await usuario_repository_1.usuarioRepository.findByEmail(email);
        if (exists)
            throw new error_1.ApiError(409, 'Email já cadastrado', 'EMAIL_IN_USE');
        const hash = await bcrypt_1.default.hash(senha, 10);
        const user = await usuario_repository_1.usuarioRepository.create(email, hash);
        return { id: user.id, email: user.email };
    },
    async login(email, senha) {
        const user = await usuario_repository_1.usuarioRepository.findByEmail(email);
        if (!user)
            throw new error_1.ApiError(401, 'Credenciais inválidas', 'INVALID_CREDENTIALS');
        const ok = await bcrypt_1.default.compare(senha, user.senha);
        if (!ok)
            throw new error_1.ApiError(401, 'Credenciais inválidas', 'INVALID_CREDENTIALS');
        const token = jsonwebtoken_1.default.sign({ sub: user.id, email: user.email }, env_1.env.JWT_SECRET, { expiresIn: env_1.env.JWT_EXPIRES_IN });
        return { token, user: { id: user.id, email: user.email } };
    }
};
