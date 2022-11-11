import express, { Express, Router } from 'express';
import { DAOProfileController } from '../../controllers/daoControllers/dao';
import { DAOMemberController } from '../../controllers/daoControllers/daoMember';
import { DAORoleController } from '../../controllers/daoControllers/daoRole';
// import { DAOPartnerController } from '../../controllers/daoControllers/daoPartner';
// import { DAOPartnerSocialController } from '../../controllers/daoControllers/daoPartnerSocial';
import { DAOBlogController } from '../../controllers/daoControllers/blogs';
import { DAOCollaborationController } from '../../controllers/daoControllers/collaboration';
import { DAOInviteController } from '../../controllers/daoControllers/daoInvite';
import { DAOSocialController } from '../../controllers/daoControllers/daoSocial';
import { DAODepartmentController } from '../../controllers/daoControllers/departments';
import { DAOFavouriteController } from '../../controllers/daoControllers/favourite';
import { MemberRoleController } from '../../controllers/daoControllers/memberRole';
import { DAOReviewController } from '../../controllers/daoControllers/review';
import { DAOTokenController } from '../../controllers/daoControllers/token';
// import { requireAuth } from '../../middlewares/requireAuth';
//import { adminRoleAuth } from '../../middlewares/DAORoleAuth';
import { DAOAnalyticsController } from '../../controllers/daoControllers/daoAnalytics';
import { manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';
// import { verifyAuth } from '../../middlewares/verifyAuth';
import {requireVerifyAuth} from '../../helper/injectionHelper'

export class DAORouter {
    app: Express;
    private router: Router;
    private daoProfileController: DAOProfileController;
    private daoMemberController: DAOMemberController;
    //private daoPartnerController: DAOPartnerController;
    //private DAOPartnerSocialController: DAOPartnerSocialController;
    private daoRoleController: DAORoleController;
    private daoSocialController: DAOSocialController;
    private daoFavouriteController: DAOFavouriteController;
    private daoTokenController: DAOTokenController;
    private daoMemberRoleController: MemberRoleController;
    private daoInviteController: DAOInviteController;
    private daoCollaborationController: DAOCollaborationController;
    private daoDepartmentController: DAODepartmentController;
    private daoBlogController: DAOBlogController;
    private daoReviewController: DAOReviewController;
    private analyticsController: DAOAnalyticsController;

    constructor(app: Express) {
        this.app = app;
        this.router = express.Router();
        this.daoProfileController = new DAOProfileController();
        this.daoMemberController = new DAOMemberController();
        //this.daoPartnerController = new DAOPartnerController();
        this.daoRoleController = new DAORoleController();
        this.daoSocialController = new DAOSocialController();
        //this.DAOPartnerSocialController = new DAOPartnerSocialController();
        this.daoFavouriteController = new DAOFavouriteController();
        this.daoTokenController = new DAOTokenController();
        this.daoMemberRoleController = new MemberRoleController();
        this.daoInviteController = new DAOInviteController();
        this.daoCollaborationController = new DAOCollaborationController();
        this.daoDepartmentController = new DAODepartmentController();
        this.daoBlogController = new DAOBlogController();
        this.daoReviewController = new DAOReviewController();
        this.analyticsController = new DAOAnalyticsController();
    }

    daoRouter = () => {
        //DAOProfile
        this.router.post('/create', requireVerifyAuth, this.daoProfileController.createDaoProfile);
        this.router.get('/get/:daoId', requireVerifyAuth, this.daoProfileController.getDaoProfile);
        this.router.get('/getbyguildid/:guildId', this.daoProfileController.getDaobyGuildId);
        this.router.get('/getformember/:memberId', requireVerifyAuth, this.daoProfileController.getDaoForMember);
        this.router.post(
            '/update',
            manageDaoAccess,
            this.daoProfileController.updateDaoProfile
        );
        this.router.delete(
            '/delete/:daoId',
            manageDaoAccess,
            this.daoProfileController.deleteDao
        );
        this.router.get(
            '/members/:daoId/:access',
            requireVerifyAuth,
            this.daoProfileController.getMembersByAccess
        );
        this.router.get('/getlastestdao/:memberId', this.daoProfileController.getLatestDAOForMember);
        this.router.post('/update/onboarding', this.daoProfileController.updateOnBoardingForDAO);

        //DAO member
        this.router.post('/member/create',requireVerifyAuth, this.daoMemberController.createDaoMember);
        this.router.get('/member/list/:daoId', requireVerifyAuth, this.daoMemberController.getDaoMember);
        this.router.delete(
            '/member/delete/:daoId/:memberId',
            requireVerifyAuth,
            this.daoMemberController.deleteDaoMember
        );
        this.router.post('/member/createbulk', requireVerifyAuth, this.daoMemberController.createBulkDaoMember);
        this.router.get('/member/getalluuid/:daoId', this.daoMemberController.listmemberforDAOUUID);
        //snapshot
        this.router.post(
            '/add/snapshot',
            manageDaoAccess,
            this.daoProfileController.addSnapshot
        );
        this.router.get('/member/team/:daoId/:memberId', this.daoMemberController.getTeamMemberInfo);

        this.router.post('/add/onboarding/snapshot', this.daoProfileController.addSnapshot);

        //DAO partner
        // this.router.post('/partner/create', requireAuth, verifyAuth, this.daoPartnerController.createPartner);
        // this.router.get('/partner/get/:daoId', requireAuth, verifyAuth, this.daoPartnerController.getPartner);
        // this.router.delete(
        //   '/partner/delete/:daoId/:partnerId',
        //   adminRoleAuth,
        //   requireAuth,
        //   verifyAuth,
        //   this.daoPartnerController.deletePartner
        // );

        //DAO role
        this.router.post(
            '/role/create',
            manageDaoAccess,
            this.daoRoleController.createDaoRole
        );
        this.router.get('/role/get/:daoId', viewAccess, requireVerifyAuth, this.daoRoleController.getDaoRole);
        this.router.delete(
            '/role/delete/:daoId/:roleId',
            manageDaoAccess,
            this.daoRoleController.deleteRole
        );
        this.router.post('/role/createbulk', requireVerifyAuth, this.daoRoleController.createBulkRole);
        this.router.post(
            '/role/update',
            manageDaoAccess,
            this.daoRoleController.updateDaoRole
        );
        this.router.post('/role/updatediscord', requireVerifyAuth, this.daoRoleController.updateDiscordRole);
        this.router.get(
            '/role/get/member/:daoId/:memberId',
            viewAccess,
            this.daoRoleController.getMemberRole
        );

        //Member Role

        this.router.post(
            '/memberrole/create',
            manageDaoAccess,
            this.daoMemberRoleController.create
        );
        this.router.delete(
            '/memberrole/delete/:memberRoleId',
            manageDaoAccess,
            this.daoMemberRoleController.delete
        );

        //DAO social
        this.router.post('/social/create', requireVerifyAuth, this.daoSocialController.createSocial);
        this.router.get('/social/get/:daoId', requireVerifyAuth, this.daoSocialController.getSocial);
        this.router.post(
            '/social/update',
            manageDaoAccess,
            this.daoSocialController.updateSocial
        );
        this.router.delete(
            '/social/delete/:daoId/:socialId',
            manageDaoAccess,
            this.daoSocialController.deleteSocial
        );

        //DAO partner social
        // this.router.post('/partnersocial/create', this.DAOPartnerSocialController.createPartnerSocial);
        // this.router.get('/partnersocial/get/:daoId', this.DAOPartnerSocialController.getPartnerSocial);
        // this.router.delete(
        //   '/partnersocial/delete/:daoId/:partnerSocialId',
        //   this.DAOPartnerSocialController.deletePartnerSocial
        // );
        // this.router.post('/partnersocial/update', this.DAOPartnerSocialController.updatePartnerSocial);

        //Favourties
        this.router.post('/favourites/create', requireVerifyAuth, this.daoFavouriteController.createFavourite);
        this.router.get('/favourites/get/:memberId', requireVerifyAuth, this.daoFavouriteController.getFavourite);
        this.router.get(
            '/favourites/countfordao/:daoId',
            requireVerifyAuth,
            this.daoFavouriteController.countFavouriteForDAO
        );
        this.router.delete(
            '/favourites/delete/:favouriteId',
            requireVerifyAuth,
            this.daoFavouriteController.deleteFavourite
        );

        //Token
        this.router.post('/token/create', requireVerifyAuth, this.daoTokenController.create);
        this.router.get('/token/get/:daoId', requireVerifyAuth, this.daoTokenController.getToken);
        this.router.delete('/token/delete/:tokenId', requireVerifyAuth, this.daoTokenController.delete);
        this.router.post('/token/update', requireVerifyAuth, this.daoTokenController.update);

        //DAO Invite
        this.router.post('/invite/create', requireVerifyAuth, this.daoInviteController.create);
        this.router.get('/invite/get/:daoId', requireVerifyAuth, this.daoInviteController.getInviteForDAO);
        this.router.post('/invite/update', requireVerifyAuth, this.daoInviteController.update);
        this.router.delete('/invite/delete/:inviteId', requireVerifyAuth, this.daoInviteController.deleteInvite);
        this.router.get(
            '/invite/byreceiver/:receiverId',
            requireVerifyAuth,
            this.daoInviteController.getByReceiverId
        );

        this.router.get('/sharelink/:twitter', this.daoInviteController.getDashboardByShareLink);

        //DAO Collaboration
        this.router.post(
            '/collaboration/create',
            manageDaoAccess,
            this.daoCollaborationController.create
        );
        this.router.get(
            '/collaboration/get/:daoId',
            requireVerifyAuth,
            this.daoCollaborationController.listForDAO
        );
        this.router.delete(
            '/collaboration/delete/:collaborationId',
            manageDaoAccess,
            this.daoCollaborationController.deleteCollaboration
        );

        //Department
        this.router.post('/department/onboarding/createbulk', this.daoDepartmentController.createDepartmentOnboarding);
        this.router.post(
            '/department/create',
            manageDaoAccess,
            this.daoDepartmentController.createDepartment
        );
        this.router.get(
            '/department/get/:daoId',
            viewAccess,
            this.daoDepartmentController.listDepartmentForDAO
        );
        this.router.delete(
            '/department/delete/:departmentId',
            manageDaoAccess,
            this.daoDepartmentController.deleteDepartment
        );

        // Blogs
        this.router.post('/blog/create', manageDaoAccess, this.daoBlogController.createBlog);
        this.router.get('/blog/get/:daoId', viewAccess, this.daoBlogController.listBlogForDAO);
        this.router.delete(
            '/blog/delete/:blogId',
            manageDaoAccess,
            this.daoBlogController.deleteBlog
        );

        // Reviews
        this.router.post('/review/create', requireVerifyAuth, this.daoReviewController.createReview);
        this.router.get('/review/get/:daoId', requireVerifyAuth, this.daoReviewController.listReviewForDAO);
        this.router.delete('/review/delete/:reviewId', requireVerifyAuth, this.daoReviewController.deleteReview);

        //alaytics
        this.router.get('/analytics/dao/:daoId', this.analyticsController.getAnalyticsForDAO);
        this.router.post('/analytics/dao/add', this.analyticsController.addAnalytics);
        //Adding the router to the app
        this.app.use('/api/dao', this.router);
    };
}
