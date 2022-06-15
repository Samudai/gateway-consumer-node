import express, { Express } from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middlewares/errorHandler';
import { body, validationResult } from 'express-validator';
import { RequestValidationError } from './errors/requestValidationError';
import { NotFoundError } from './errors/notFoundError';
import { ProjectRouter } from './routes/projects';
import { TaskRouter } from './routes/tasks';
import { SubTaskRouter } from './routes/subtasks';

require('dotenv').config();

const app: Express = express();

//Middlewares
app.use(json());
app.set('trust proxy', true);
app.use(cookieParser());


//Routes
app.use(ProjectRouter)
app.use(TaskRouter)
app.use(SubTaskRouter)

app.get('*', (req, res) => {
  throw new NotFoundError();
});


//Error Handler
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Project Management Service is running on port ${process.env.PORT}`);
});
