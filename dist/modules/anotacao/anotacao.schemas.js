"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.idParamSchema = exports.updateAnotacaoSchema = exports.createAnotacaoSchema = void 0;
const zod_1 = require("zod");
exports.createAnotacaoSchema = zod_1.z.object({
    body: zod_1.z.object({
        titulo: zod_1.z.string().min(1),
        conteudo: zod_1.z.string().default(''),
        favorita: zod_1.z.boolean().optional()
    })
});
exports.updateAnotacaoSchema = zod_1.z.object({
    body: zod_1.z.object({
        titulo: zod_1.z.string().min(1).optional(),
        conteudo: zod_1.z.string().optional(),
        favorita: zod_1.z.boolean().optional()
    }),
    params: zod_1.z.object({ id: zod_1.z.string().regex(/^\d+$/) })
});
exports.idParamSchema = zod_1.z.object({
    params: zod_1.z.object({ id: zod_1.z.string().regex(/^\d+$/) })
});
