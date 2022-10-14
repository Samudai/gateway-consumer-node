import express, { Express, Router } from 'express';

import { FormResponseController } from '../../controllers/formController/formResponse';
import { FormController } from '../../controllers/formController/form';

export class FormRouter {
    app: Express;

    private router: Router;

    private formController: FormController;
    private formResponseController: FormResponseController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.formController = new FormController();
        this.formResponseController = new FormResponseController();
    }

    formRouter = () => {
        // Form Routes
        this.router.post('/deal/create', this.formController.createForm);
        this.router.get('/deal/get/:formId', this.formController.getForm);
        this.router.post('/deal/form/update', this.formController.updateForm);
        this.router.delete('/deal/form/delete/:formId', this.formController.deleteForm);

        // Form Response Routes
        this.router.post('/deal/response/create', this.formResponseController.createResponse);
        this.router.get('/deal/response/get/:responseId', this.formResponseController.getFormResponse);
        this.router.get('/deal/response/getbyform/:formId', this.formResponseController.getFormResponse);
        this.router.delete('/deal/response/delete/:responseId', this.formResponseController.deleteResponse);

        this.app.use('/api/form', this.router);
    };
}
