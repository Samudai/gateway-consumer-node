import express, { Express, Router } from 'express';
import { FileController } from '../../controllers/projectController/fileUpload';
// import { requireAuth } from '../../middlewares/requireAuth';
// import { verifyAuth } from '../../middlewares/verifyAuth';
import {requireVerifyAuth} from '../../helper/injectionHelper'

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
        this.router.post('/upload/project', requireVerifyAuth, this.uploadController.uploadProjectFile);
        this.router.post('/upload/task', requireVerifyAuth, this.uploadController.uploadTaskFile);
        this.router.get('/get/project/:projectId', requireVerifyAuth, this.uploadController.getProjectFile);
        this.router.get('/get/task/:taskId', requireVerifyAuth, this.uploadController.getTaskFile);
        this.app.use('/api/file', this.router);
    };
}
