"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.anotacaoController = void 0;
const anotacao_service_1 = require("./anotacao.service");
exports.anotacaoController = {
    async list(req, res, next) {
        try {
            const userId = req.user.id;
            const notes = await anotacao_service_1.anotacaoService.list(userId);
            res.json(notes);
        }
        catch (e) {
            next(e);
        }
    },
    async create(req, res, next) {
        try {
            const userId = req.user.id;
            const { titulo, conteudo, favorita } = req.body;
            const note = await anotacao_service_1.anotacaoService.create(userId, { titulo, conteudo, favorita });
            res.status(201).json(note);
        }
        catch (e) {
            next(e);
        }
    },
    async get(req, res, next) {
        try {
            const userId = req.user.id;
            const id = Number(req.params.id);
            const note = await anotacao_service_1.anotacaoService.get(userId, id);
            res.json(note);
        }
        catch (e) {
            next(e);
        }
    },
    async update(req, res, next) {
        try {
            const userId = req.user.id;
            const id = Number(req.params.id);
            const { titulo, conteudo, favorita } = req.body;
            const note = await anotacao_service_1.anotacaoService.update(userId, id, { titulo, conteudo, favorita });
            res.json(note);
        }
        catch (e) {
            next(e);
        }
    },
    async remove(req, res, next) {
        try {
            const userId = req.user.id;
            const id = Number(req.params.id);
            await anotacao_service_1.anotacaoService.remove(userId, id);
            res.status(204).send();
        }
        catch (e) {
            next(e);
        }
    }
};
