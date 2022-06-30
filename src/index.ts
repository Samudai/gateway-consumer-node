import express, { Express } from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { errorHandler } from './middlewares/errorHandler';

import { body, validationResult } from 'express-validator';
import { RequestValidationError } from './errors/requestValidationError';
import { NotFoundError } from './errors/notFoundError';
import { ProjectRouter } from './routes/project-management/projects';
import { TaskRouter } from './routes/project-management/tasks';
import { SubTaskRouter } from './routes/project-management/subtasks';
import { loginRouter } from './routes/access-management/login';
import { logoutRouter } from './routes/access-management/logout';
import { signupRouter } from './routes/access-management/signup';
import { accessRouter } from './routes/access-management/accessRoles';
import { memberRouter } from './routes/access-management/members';
import { projectAccessRouter } from './routes/access-management/projectAccess';
import { daoRouter } from './routes/dao-service/dao';
import { daomemberRouter } from './routes/dao-service/daoMember';
import { daopartnerRouter } from './routes/dao-service/daoPartner';
import { daoroleRouter } from './routes/dao-service/daoRole';

require('express-async-errors');
require('dotenv').config();

const app: Express = express();

//Middlewares
app.use(json());
app.set('trust proxy', true);
app.use(cookieParser());
app.use(
  cors({
    origin: ['http://dev.samudai.xyz', 'http://localhost:3001', 'http://localhost:3000', 'http://64.227.177.25:8080'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With', 'X-CSRF-Token'],
  })
);
app.use(morgan('combined'));

//Routes
app.use(ProjectRouter);
app.use(TaskRouter);
app.use(SubTaskRouter);
app.use(loginRouter);
app.use(logoutRouter);
app.use(signupRouter);
app.use(accessRouter);
app.use(memberRouter);
app.use(projectAccessRouter);
app.use(daoRouter);
app.use(daomemberRouter);
app.use(daopartnerRouter);
app.use(daoroleRouter);

app.get('*', (req, res) => {
  throw new NotFoundError();
});

//Error Handler
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Gateway-consumer-node is running on port ${process.env.PORT}`);
});
