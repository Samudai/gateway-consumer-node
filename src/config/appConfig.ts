import { Express } from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import cookieSession from 'cookie-session';
import fileUpload from 'express-fileupload';
import timeout from 'connect-timeout';
import { timeoutHandler } from '../middlewares/timeoutHandler';
export class AppConfig {
    app: Express;

    constructor(app: Express) {
        this.app = app;
    }

    setAppConfig = () => {
        // this.app.use(timeout('5s'));
        // this.app.use(timeoutHandler);
        this.app.use(json());
        this.app.set('trust proxy', true);
        //this.app.use(cookieParser());
        this.app.use(
            cookieSession({
                signed: false,
                httpOnly: true,
                maxAge: 24 * 60 * 60 * 1000, // 24 hours
            })
        );
        this.app.use(
            cors({
                origin: [
                    'http://dev.samudai.xyz',
                    'https://dev.samudai.xyz',
                    'http://localhost:3001',
                    'http://localhost:3000',
                    'http://stage.samudai.xyz',
                    'https://stage.samudai.xyz',
                    'http://app.samudai.xyz',
                    'https://app.samudai.xyz',
                    'https://replit.com',
                    'https://replco.util.repl.co',
                    'https://repl.co',
                    'https://dev-parcel.samudai.xyz',
                    'https://samudai-app-view.web.app/',
                ],
                methods: ['GET', 'POST', 'DELETE'],
                credentials: true,
                allowedHeaders: [
                    'Content-Type',
                    'Authorization',
                    'Accept',
                    'Origin',
                    'X-Requested-With',
                    'X-CSRF-Token',
                    'daoid',
                    'memberid',
                    'projectid',
                    'daoId',
                    'memberId',
                    'projectId',
                    'taskid',
                    'taskId',
                ],
            })
        );
        this.app.use(morgan('short'));
        this.app.use(
            fileUpload({
                limits: { fileSize: 5 * 1024 * 1024 },
            })
        );
    };

    includeConfig = () => {
        this.setAppConfig();
    };
}
