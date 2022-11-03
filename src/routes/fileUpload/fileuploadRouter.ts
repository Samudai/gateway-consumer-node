import express, { Express, Router } from 'express';
import { FileController } from '../../controllers/projectController/fileUpload';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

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
        this.router.post('/upload/project', requireAuth, verifyAuth, this.uploadController.uploadProjectFile);
        this.router.post('/upload/task', requireAuth, verifyAuth, this.uploadController.uploadTaskFile);
        this.router.get('/get/project/:projectId', requireAuth, verifyAuth, this.uploadController.getProjectFile);
        this.router.get('/get/task/:taskId', requireAuth, verifyAuth, this.uploadController.getTaskFile);
        this.app.use('/api/file', this.router);
    };
}
