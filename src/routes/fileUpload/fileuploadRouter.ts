import express, { Router, Express } from 'express';
import { FileController } from '../../controllers/projectController/fileUpload';

export class UploadRouter {
  app: Express;
  private router: Router;
  private uploadController: FileController;

  constructor(app: Express) {
    this.app = app;
    this.router = express.Router();
    this.uploadController = new FileController();
  }

  uploadRouter = () => {
    this.router.post('/upload/project', this.uploadController.uploadProjectFile);
    this.router.post('/upload/task', this.uploadController.uploadTaskFile);
    this.router.get('/get/project/:projectId', this.uploadController.getProjectFile);
    this.router.get('/get/task/:taskId', this.uploadController.getTaskFile);
    this.app.use('/api/file', this.router);
  };
}
