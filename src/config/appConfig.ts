import { Express } from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import cookieSession from 'cookie-session';
import { corsHandler } from '../middlewares/corsHandler';

const allowedOrigins = [
  'http://dev.samudai.xyz',
  'https://dev.samudai.xyz',
  'http://localhost:3001',
  'http://localhost:3000',
  'http://stage.samudai.xyz',
  'https://stage.samudai.xyz',
  'http://app.samudai.xyz',
  'https://app.samudai.xyz',
];

const options: cors.CorsOptions = {
  origin: allowedOrigins,
  credentials: true
};

export class AppConfig {
  app: Express;

  constructor(app: Express) {
    this.app = app;
  }

  setAppConfig = () => {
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
    // this.app.use(cors(options));
    this.app.use(morgan('short'));
    this.app.use(corsHandler)
  };

  includeConfig = () => {
    this.setAppConfig();
  };
}
