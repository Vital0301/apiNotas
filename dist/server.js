"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const http_1 = require("http");
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const server = (0, http_1.createServer)(app_1.default);
const port = env_1.env.PORT;
server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`BnotasWeb API listening on http://localhost:${port}`);
});
