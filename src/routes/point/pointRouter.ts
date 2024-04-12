import express, { Express, Router } from 'express';
import { PointController } from '../../controllers/pointController/point';
import { PointLoginController } from '../../controllers/pointController/pointLogin';

export class PointsRouter {

    app: Express;
    private router: Router;
    pointController: PointController;
    pointLoginController: PointLoginController;

    constructor(app: Express) {
        this.app = app;

        this.router = express.Router();
        this.pointController = new PointController();
        this.pointLoginController = new PointLoginController();
    }

    pointsRouter = () => {
        // Login
        this.router.post('/login', this.pointLoginController.login);
        this.router.post('/sendverificationmail', this.pointLoginController.sendEmailVerificationMail);

        
        // Point
        this.router.post('/add', this.pointController.addPoint);

        this.app.use('/api/point', this.router);
    };
}