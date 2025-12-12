"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.anotacaoRepository = void 0;
const knex_1 = require("../../db/knex");
const table = 'anotacao';
const linkTable = 'usuario_anotacao';
exports.anotacaoRepository = {
    async createForUser(userId, data) {
        return await knex_1.knex.transaction(async (trx) => {
            const now = knex_1.knex.fn.now();
            const [noteId] = await trx(table).insert({
                titulo: data.titulo,
                conteudo: data.conteudo ?? '',
                dataCriacao: now,
                dataModificacao: now,
                favorita: data.favorita ? 1 : 0
            });
            await trx(linkTable).insert({ usuario_id: userId, anotacao_id: Number(noteId) });
            const note = await trx(table).where({ id: Number(noteId) }).first();
            return note;
        });
    },
    async listByUser(userId) {
        const rows = await (0, knex_1.knex)(table)
            .select('anotacao.*')
            .innerJoin(linkTable, `${linkTable}.anotacao_id`, `${table}.id`)
            .where(`${linkTable}.usuario_id`, userId)
            .orderBy('anotacao.dataCriacao', 'desc');
        return rows;
    },
    async getByIdForUser(userId, id) {
        const row = await (0, knex_1.knex)(table)
            .select('anotacao.*')
            .innerJoin(linkTable, `${linkTable}.anotacao_id`, `${table}.id`)
            .where(`${linkTable}.usuario_id`, userId)
            .andWhere('anotacao.id', id)
            .first();
        return row;
    },
    async updateForUser(userId, id, data) {
        const belongs = await (0, knex_1.knex)(linkTable)
            .where({ usuario_id: userId, anotacao_id: id })
            .first();
        if (!belongs)
            return 0;
        const now = knex_1.knex.fn.now();
        const updateData = { dataModificacao: now };
        if (data.titulo !== undefined)
            updateData.titulo = data.titulo;
        if (data.conteudo !== undefined)
            updateData.conteudo = data.conteudo;
        if (data.favorita !== undefined)
            updateData.favorita = data.favorita ? 1 : 0;
        const updated = await (0, knex_1.knex)(table).where({ id }).update(updateData);
        return updated;
    },
    async deleteForUser(userId, id) {
        return await knex_1.knex.transaction(async (trx) => {
            const belongs = await trx(linkTable).where({ usuario_id: userId, anotacao_id: id }).first();
            if (!belongs)
                return 0;
            await trx(linkTable).where({ usuario_id: userId, anotacao_id: id }).del();
            const deleted = await trx(table).where({ id }).del();
            return deleted;
        });
    }
};
