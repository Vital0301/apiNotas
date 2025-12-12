"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const usuario_routes_1 = __importDefault(require("./usuario.routes"));
const anotacao_routes_1 = __importDefault(require("./anotacao.routes"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const openapi_1 = require("../docs/openapi");
const router = (0, express_1.Router)();
router.use(usuario_routes_1.default);
router.use(anotacao_routes_1.default);
router.get('/docs.json', (_req, res) => res.json(openapi_1.openapiSpec));
router.use('/docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(openapi_1.openapiSpec));
exports.default = router;
