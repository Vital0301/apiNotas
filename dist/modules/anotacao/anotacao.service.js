"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.anotacaoService = void 0;
const error_1 = require("../../middlewares/error");
const anotacao_repository_1 = require("./anotacao.repository");
const mapNote = (n) => ({
    ...n,
    favorita: !!n.favorita
});
exports.anotacaoService = {
    async list(userId) {
        const notes = await anotacao_repository_1.anotacaoRepository.listByUser(userId);
        return notes.map(mapNote);
    },
    async create(userId, data) {
        const note = await anotacao_repository_1.anotacaoRepository.createForUser(userId, data);
        return mapNote(note);
    },
    async get(userId, id) {
        const note = await anotacao_repository_1.anotacaoRepository.getByIdForUser(userId, id);
        if (!note)
            throw new error_1.ApiError(404, 'Anotação não encontrada', 'NOT_FOUND');
        return mapNote(note);
    },
    async update(userId, id, data) {
        const updated = await anotacao_repository_1.anotacaoRepository.updateForUser(userId, id, data);
        if (!updated)
            throw new error_1.ApiError(404, 'Anotação não encontrada', 'NOT_FOUND');
        return this.get(userId, id);
    },
    async remove(userId, id) {
        const deleted = await anotacao_repository_1.anotacaoRepository.deleteForUser(userId, id);
        if (!deleted)
            throw new error_1.ApiError(404, 'Anotação não encontrada', 'NOT_FOUND');
    }
};
