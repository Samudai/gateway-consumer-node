import express, { Express, Router } from 'express';
import { PointController } from '../../controllers/pointController/point';
import { PointLoginController } from '../../controllers/pointController/pointLogin';
import { PointMemberController } from '../../controllers/pointController/pointMember';

export class PointsRouter {
    app: Express;
    private router: Router;
    pointController: PointController;
    pointLoginController: PointLoginController;
    pointMemberController: PointMemberController;

    constructor(app: Express) {
        this.app = app;

        this.router = express.Router();
        this.pointController = new PointController();
        this.pointLoginController = new PointLoginController();
        this.pointMemberController = new PointMemberController();
    }

    pointsRouter = () => {
        // Login
        this.router.post('/login', this.pointLoginController.login);
        this.router.post('/sendverificationmail', this.pointLoginController.sendEmailVerificationMail);
        this.router.post('/verifyemail', this.pointLoginController.verifyEmail);
        this.router.post('/linkdiscord', this.pointLoginController.linkDiscordPoints);

        // Point
        this.router.post('/add', this.pointController.addPoint);
        this.router.post('/linkdiscordbot/:point_id/:guild_id', this.pointController.linkdiscordbotForPoint);
        this.router.get('/getpointbyid/:point_id', this.pointController.getPointByPointId);

        // Point Member
        this.router.post('/member/fetch', this.pointMemberController.fetchMember);
        this.router.post('/member/update/name&email', this.pointMemberController.UpdateNameAndEmail);
        this.router.post('/member/update/isonboarded', this.pointMemberController.UpdateIsOnboarded);
        this.router.post('/member/addpoint', this.pointMemberController.CreatePointForMember);
        this.router.get('/member/getpoint/:member_id', this.pointMemberController.GetPointForMember);
        this.router.get('/member/getActivity/:point_id/:page_number/:limit', this.pointMemberController.GetActivity);
        this.router.get(
            '/member/getMemberActivity/:member_id/:page_number/:limit',
            this.pointMemberController.GetMemberActivity
        );
        this.router.get(
            '/member/getLeaderBoard/:point_id/:page_number/:limit',
            this.pointMemberController.GetLeaderBoard
        );
        this.router.get('/member/getdiscord/:member_id', this.pointMemberController.GetDiscordForMember);

        this.app.use('/api/point', this.router);
    };
}
