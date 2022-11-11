import express, { Express, Router } from 'express';
import { FileController } from '../../controllers/projectController/fileUpload';
import { SpacesFileUploadController } from '../../controllers/fileuploadController/spacesFileUpload';
import { requireAuth } from '../../middlewares/requireAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class UploadRouter {
    app: Express;
    private router: Router;
    private uploadController: FileController;
    private spacesFileUploadController: SpacesFileUploadController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.uploadController = new FileController();
        this.spacesFileUploadController = new SpacesFileUploadController();
    }

    uploadRouter = () => {
        //Folder structure
        this.router.post('/folder/create', requireAuth, verifyAuth, this.uploadController.createProjectFolders);
        this.router.get('/folder/:folderId', requireAuth, verifyAuth, this.uploadController.getProjectFolderById);
        this.router.get(
            '/folder/byproject/:projectId',
            requireAuth,
            verifyAuth,
            this.uploadController.getProjectFileFolders
        );
        this.router.put('/folder/update', requireAuth, verifyAuth, this.uploadController.updateProjectFolder);
        this.router.delete(
            '/folder/delete/:folderId',
            requireAuth,
            verifyAuth,
            this.uploadController.deleteProjectFolder
        );

        //File uploads
        this.router.post('/file/upload/project', requireAuth, verifyAuth, this.uploadController.uploadProjectFile);
        this.router.post('/file/upload/task', requireAuth, verifyAuth, this.uploadController.uploadTaskFile);
        this.router.get(
            '/file/get/project/:folderId',
            requireAuth,
            verifyAuth,
            this.uploadController.getProjectFileFolders
        );
        this.router.get('/file/get/task/:taskId', requireAuth, verifyAuth, this.uploadController.getTaskFile);
        this.router.delete(
            '/file/delete/project/:projectFileId',
            requireAuth,
            verifyAuth,
            this.uploadController.deleteProjectFile
        );
        this.router.delete(
            '/file/delete/task/:taskFileId',
            requireAuth,
            verifyAuth,
            this.uploadController.deleteTaskFile
        );

        //spaces file upload
        this.router.post('/upload/spaces', requireAuth, verifyAuth, this.spacesFileUploadController.uploadFile);

        this.app.use('/api', this.router);
    };
}
