"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppConfig = void 0;
const cors_1 = __importDefault(require("cors"));
const body_parser_1 = require("body-parser");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const morgan_1 = __importDefault(require("morgan"));
class AppConfig {
    constructor(app) {
        this.setAppConfig = () => {
            this.app.use((0, body_parser_1.json)());
            this.app.set('trust proxy', true);
            this.app.use((0, cookie_parser_1.default)());
            this.app.use((0, cors_1.default)({
                origin: [
                    'http://dev.samudai.xyz',
                    'http://localhost:3001',
                    'http://localhost:3000',
                    'http://64.227.177.25:8080',
                    'http://stage.samudai.xyz',
                ],
                methods: ['GET', 'POST', 'PUT', 'DELETE'],
                credentials: true,
                allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With', 'X-CSRF-Token'],
            }));
            this.app.use((0, morgan_1.default)('short'));
        };
        this.includeConfig = () => {
            this.setAppConfig();
        };
        this.app = app;
    }
}
exports.AppConfig = AppConfig;
