"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Server = void 0;
const express_1 = __importDefault(require("express"));
const appConfig_1 = require("./config/appConfig");
const routes_1 = require("./routes/routes");
require('dotenv').config();
class Server {
    constructor() {
        this.appConfig = () => {
            new appConfig_1.AppConfig(this.app).includeConfig();
        };
        this.routeConfig = () => {
            new routes_1.Routes(this.app).routesConfig();
        };
        this.startServer = () => __awaiter(this, void 0, void 0, function* () {
            try {
                this.appConfig();
                this.routeConfig();
                this.app.listen(process.env.PORT, () => {
                    console.log('Gateway Consumer Node is running on port', process.env.PORT);
                });
            }
            catch (err) {
                console.error(err);
                process.exit(1);
            }
        });
        this.app = (0, express_1.default)();
    }
}
exports.Server = Server;
