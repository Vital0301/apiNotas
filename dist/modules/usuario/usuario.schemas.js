"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.createUsuarioSchema = void 0;
const zod_1 = require("zod");
exports.createUsuarioSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email(),
        senha: zod_1.z.string().min(1)
    })
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email(),
        senha: zod_1.z.string().min(1)
    })
});
