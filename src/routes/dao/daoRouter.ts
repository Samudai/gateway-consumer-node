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
import { TokenGatingController } from '../../controllers/daoControllers/tokengating';
import { requireAuth } from '../../middlewares/requireAuth';
//import { adminRoleAuth } from '../../middlewares/DAORoleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';
import { manageDaoAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { DAOAnalyticsController } from '../../controllers/daoControllers/daoAnalytics';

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
    private daoTokenGatingController: TokenGatingController;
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
        this.daoTokenGatingController = new TokenGatingController();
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
        this.router.post('/create', requireAuth, verifyAuth, this.daoProfileController.createDaoProfile);
        this.router.get('/get/:daoId', requireAuth, verifyAuth, this.daoProfileController.getDaoProfile);
        this.router.get(
            '/getbyguildid/:guildId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.daoProfileController.getDaobyGuildId
        );
        this.router.get('/getformember/:memberId', requireAuth, verifyAuth, this.daoProfileController.getDaoForMember);
        this.router.post(
            '/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoProfileController.updateDaoProfile
        );
        this.router.delete(
            '/delete/:daoId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoProfileController.deleteDao
        );
        this.router.get(
            '/members/:daoId/:access',
            requireAuth,
            verifyAuth,
            this.daoProfileController.getMembersByAccess
        );
        this.router.get('/getlastestdao/:memberId', this.daoProfileController.getLatestDAOForMember);
        this.router.post('/update/onboarding', this.daoProfileController.updateOnBoardingForDAO);

        //DAO member
        this.router.post('/member/create', requireAuth, verifyAuth, this.daoMemberController.createDaoMember);
        this.router.get('/member/list/:daoId', requireAuth, verifyAuth, this.daoMemberController.getDaoMember);
        this.router.delete(
            '/member/delete/:daoId/:memberId',
            requireAuth,
            verifyAuth,
            this.daoMemberController.deleteDaoMember
        );
        this.router.post('/member/createbulk', requireAuth, verifyAuth, this.daoMemberController.createBulkDaoMember);
        this.router.get('/member/getalluuid/:daoId', this.daoMemberController.listmemberforDAOUUID);
        //snapshot
        this.router.post(
            '/add/snapshot',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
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
            requireAuth,
            verifyAuth,
            this.daoRoleController.createDaoRole
        );
        this.router.get('/role/get/:daoId', viewAccess, requireAuth, verifyAuth, this.daoRoleController.getDaoRole);
        this.router.delete(
            '/role/delete/:daoId/:roleId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoRoleController.deleteRole
        );
        this.router.post('/role/createbulk', requireAuth, verifyAuth, this.daoRoleController.createBulkRole);
        this.router.post(
            '/role/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoRoleController.updateDaoRole
        );
        this.router.post('/role/updatediscord', requireAuth, verifyAuth, this.daoRoleController.updateDiscordRole);
        this.router.get(
            '/role/get/member/:daoId/:memberId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.daoRoleController.getMemberRole
        );

        //Member Role

        this.router.post(
            '/memberrole/create',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoMemberRoleController.create
        );
        this.router.delete(
            '/memberrole/delete/:memberRoleId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoMemberRoleController.delete
        );

        //DAO social
        this.router.post('/social/create', verifyAuth, requireAuth, this.daoSocialController.createSocial);
        this.router.get('/social/get/:daoId', verifyAuth, requireAuth, this.daoSocialController.getSocial);
        this.router.post(
            '/social/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoSocialController.updateSocial
        );
        this.router.delete(
            '/social/delete/:daoId/:socialId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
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
        this.router.post('/favourites/create', requireAuth, verifyAuth, this.daoFavouriteController.createFavourite);
        this.router.get('/favourites/get/:memberId', requireAuth, verifyAuth, this.daoFavouriteController.getFavourite);
        this.router.get(
            '/favourites/countfordao/:daoId',
            requireAuth,
            verifyAuth,
            this.daoFavouriteController.countFavouriteForDAO
        );
        this.router.delete(
            '/favourites/delete/:favouriteId',
            requireAuth,
            verifyAuth,
            this.daoFavouriteController.deleteFavourite
        );

        //Token
        this.router.post('/token/create', requireAuth, verifyAuth, this.daoTokenController.create);
        this.router.get('/token/get/:daoId', requireAuth, verifyAuth, this.daoTokenController.getToken);
        this.router.delete('/token/delete/:tokenId', requireAuth, verifyAuth, this.daoTokenController.delete);
        this.router.post('/token/update', requireAuth, verifyAuth, this.daoTokenController.update);

        //Token Gating
        this.router.post(
            '/tokengating/create',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoTokenGatingController.create
        );
        this.router.get(
            '/tokengating/get/:daoId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.daoTokenGatingController.getTokenGating
        );
        this.router.delete(
            '/tokengating/delete/:tokenGatingId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoTokenGatingController.delete
        );
        this.router.post(
            '/tokengating/update',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoTokenGatingController.update
        );

        //DAO Invite
        this.router.post('/invite/create', requireAuth, verifyAuth, this.daoInviteController.create);
        this.router.get('/invite/get/:daoId', requireAuth, verifyAuth, this.daoInviteController.getInviteForDAO);
        this.router.post('/invite/update', requireAuth, verifyAuth, this.daoInviteController.update);
        this.router.delete('/invite/delete/:inviteId', requireAuth, verifyAuth, this.daoInviteController.deleteInvite);
        this.router.get(
            '/invite/byreceiver/:receiverId',
            requireAuth,
            verifyAuth,
            this.daoInviteController.getByReceiverId
        );

        this.router.get('/sharelink/:twitter', this.daoInviteController.getDashboardByShareLink);

        //DAO Collaboration
        this.router.post(
            '/collaboration/create',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoCollaborationController.create
        );
        this.router.get(
            '/collaboration/get/:daoId',
            requireAuth,
            verifyAuth,
            this.daoCollaborationController.listForDAO
        );
        this.router.delete(
            '/collaboration/delete/:collaborationId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoCollaborationController.deleteCollaboration
        );

        //Department
        this.router.post('/department/onboarding/create', this.daoDepartmentController.createDepartmentOnboarding);
        this.router.post(
            '/department/create',
            manageDaoAccess,
            verifyAuth,
            requireAuth,
            this.daoDepartmentController.createDepartment
        );
        this.router.get(
            '/department/get/:daoId',
            viewAccess,
            requireAuth,
            verifyAuth,
            this.daoDepartmentController.listDepartmentForDAO
        );
        this.router.delete(
            '/department/delete/:departmentId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoDepartmentController.deleteDepartment
        );

        // Blogs
        this.router.post('/blog/create', manageDaoAccess, requireAuth, verifyAuth, this.daoBlogController.createBlog);
        this.router.get('/blog/get/:daoId', viewAccess, requireAuth, verifyAuth, this.daoBlogController.listBlogForDAO);
        this.router.delete(
            '/blog/delete/:blogId',
            manageDaoAccess,
            requireAuth,
            verifyAuth,
            this.daoBlogController.deleteBlog
        );

        // Reviews
        this.router.post('/review/create', requireAuth, verifyAuth, this.daoReviewController.createReview);
        this.router.get('/review/get/:daoId', requireAuth, verifyAuth, this.daoReviewController.listReviewForDAO);
        this.router.delete('/review/delete/:reviewId', requireAuth, verifyAuth, this.daoReviewController.deleteReview);

        //alaytics
        this.router.get('/analytics/dao/:daoId', this.analyticsController.getAnalyticsForDAO);
        this.router.post('/analytics/dao/add', this.analyticsController.addAnalytics);
        //Adding the router to the app
        this.app.use('/api/dao', this.router);
    };
}
