"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usuarioController = void 0;
const usuario_service_1 = require("./usuario.service");
exports.usuarioController = {
    async create(req, res, next) {
        try {
            const { email, senha } = req.body;
            const user = await usuario_service_1.usuarioService.register(email, senha);
            res.status(201).json(user);
        }
        catch (e) {
            next(e);
        }
    },
    async login(req, res, next) {
        try {
            const { email, senha } = req.body;
            const result = await usuario_service_1.usuarioService.login(email, senha);
            res.json(result);
        }
        catch (e) {
            next(e);
        }
    }
};
