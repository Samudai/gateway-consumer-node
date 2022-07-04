import express, { Express } from 'express';
import { AppConfig } from './config/appConfig';
import { Routes } from './routes/routes';

require('dotenv').config();

export class Server {
  app: Express;

  constructor() {
    this.app = express();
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
      this.app.listen(process.env.PORT, () => {
        console.log('Gateway Consumer Node is running on port', process.env.PORT);
      });
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  };
}
