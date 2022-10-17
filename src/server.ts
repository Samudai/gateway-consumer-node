import express, { Express, Request } from 'express';
import { AppConfig } from './config/appConfig';
import httpServer from 'http';
import { Routes } from './routes/routes';
require('dotenv').config();

const io = require('socket.io');

export class Server {
    app: Express;
    server: any;
    ioSocket: any;

    constructor() {
        this.app = express();
        this.server = httpServer.createServer(this.app);
        this.ioSocket = io(this.server, {
            cors: {
                origin: '*',
            },
        });
    }

    appConfig = () => {
        new AppConfig(this.app).includeConfig();
    };

    routeConfig = () => {
        new Routes(this.app).routesConfig();
    };

    startServer = async () => {
        try {
            this.appConfig();
            this.routeConfig();

            this.ioSocket.on('connection', (socket: any) => {
                console.log(socket);
                console.log('a user connected', socket.auth.memberId);
                socket.to(socket.id).emit('connected', { message: 'connected' });
                socket.on('disconnect', () => {
                    console.log('user disconnected');
                });
            });

            this.server.listen(process.env.PORT, () => {
                console.log('Gateway consumer is running on port', process.env.PORT);
            });
        } catch (err) {
            console.error(err);
            process.exit(1);
        }
    };

    stopServer = () => {
        process.on('SIGINT', () => {
            console.info('SIGINT signal received.');
            console.log('Closing http server.');
            this.server.close(async () => {
                console.log('Http server closed.');
                process.exit(0);
            });
        });
    };
}
