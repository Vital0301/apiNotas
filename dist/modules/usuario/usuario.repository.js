"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usuarioRepository = void 0;
const knex_1 = require("../../db/knex");
const table = 'usuario';
exports.usuarioRepository = {
    async findByEmail(email) {
        const row = await (0, knex_1.knex)(table).where({ email }).first();
        return row;
    },
    async findById(id) {
        const row = await (0, knex_1.knex)(table).where({ id }).first();
        return row;
    },
    async create(email, senhaHash) {
        const [id] = await (0, knex_1.knex)(table).insert({ email, senha: senhaHash });
        return { id: Number(id), email, senha: senhaHash };
    }
};
