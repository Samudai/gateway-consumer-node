import express, { Express, Router } from 'express';
import { DAOProfileController } from '../../controllers/daoControllers/dao';
import { DAOMemberController } from '../../controllers/daoControllers/daoMember';
import { DAORoleController } from '../../controllers/daoControllers/daoRole';
// import { DAOPartnerController } from '../../controllers/daoControllers/daoPartner';
// import { DAOPartnerSocialController } from '../../controllers/daoControllers/daoPartnerSocial';
import { DAOBlogController } from '../../controllers/daoControllers/blogs';
import { DAOCollaborationController } from '../../controllers/daoControllers/collaboration';
import { DAOCollaborationPassController } from '../../controllers/daoControllers/collaborationPass';
import { DAOInviteController } from '../../controllers/daoControllers/daoInvite';
import { DAOSocialController } from '../../controllers/daoControllers/daoSocial';
import { DAODepartmentController } from '../../controllers/daoControllers/departments';
import { DAOFavouriteController } from '../../controllers/daoControllers/favourite';
import { MemberRoleController } from '../../controllers/daoControllers/memberRole';
import { DAOReviewController } from '../../controllers/daoControllers/review';
import { DAOTokenController } from '../../controllers/daoControllers/token';
//import { adminRoleAuth } from '../../middlewares/DAORoleAuth';
import { DAOAnalyticsController } from '../../controllers/daoControllers/daoAnalytics';
import { manageDAOAccess, viewAccess } from '../../middlewares/DAORoleAuth';
import { requireVerifyAuth } from '../../middlewares/verifyAuth';
import { aesDecryptRequest } from '../../config/aesDecryptConfig';
import { aesEncryptResponse, sendResponse } from '../../config/aesEncryptConfig';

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
    private daoCollaborationPassController: DAOCollaborationPassController;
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
        this.daoCollaborationPassController = new DAOCollaborationPassController();
        this.daoDepartmentController = new DAODepartmentController();
        this.daoBlogController = new DAOBlogController();
        this.daoReviewController = new DAOReviewController();
        this.analyticsController = new DAOAnalyticsController();
    }

    daoRouter = () => {
        //DAOProfile
        this.router.post(
            '/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoProfileController.createDAOProfile,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/get/:daoId',
            requireVerifyAuth,
            this.daoProfileController.getDAOProfile,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/getbyguildid/:guildId',
            this.daoProfileController.getDAObyGuildId,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/getformember/:memberId',
            requireVerifyAuth,
            this.daoProfileController.getDAOForMember,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/update',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoProfileController.updateDAOProfile,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/delete/:daoId',
            manageDAOAccess,
            this.daoProfileController.deleteDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/members/:daoId/:access',
            requireVerifyAuth,
            this.daoProfileController.getMembersByAccess,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/getlastestdao/:memberId',
            this.daoProfileController.getLatestDAOForMember,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/update/onboarding',
            aesDecryptRequest,
            this.daoProfileController.updateOnBoardingForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/update/profile_picture',
            aesDecryptRequest,
            this.daoProfileController.updatePFPForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/claimsubdomain',
            aesDecryptRequest,
            this.daoProfileController.claimSubdomainForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/checksubdomain/:subdomain',
            this.daoProfileController.checkSubdomainForDAO,
            aesEncryptResponse,
            sendResponse
        );

        this.router.get(
            '/fetchsubdomainbydaoid/:daoId',
            this.daoProfileController.fetchSubdomainByDAOId,
            aesEncryptResponse,
            sendResponse
        );

        // Tags
        this.router.get(
            '/tag/getall',
            requireVerifyAuth,
            this.daoProfileController.listTags,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/update/tags',
            aesDecryptRequest,
            this.daoProfileController.updateTagsForDAO,
            aesEncryptResponse,
            sendResponse
        );

        //DAO member
        this.router.post(
            '/member/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoMemberController.createDAOMember,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/member/list/:daoId',
            requireVerifyAuth,
            this.daoMemberController.getDAOMember,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/member/delete/:daoId/:memberId',
            requireVerifyAuth,
            this.daoMemberController.deleteDAOMember,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/member/createbulk',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoMemberController.createBulkDAOMember,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/member/getalluuid/:daoId',
            this.daoMemberController.listmemberforDAOUUID,
            aesEncryptResponse,
            sendResponse
        );
        //snapshot
        this.router.post(
            '/add/snapshot',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoProfileController.addSnapshot,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/member/team/:daoId/:memberId',
            this.daoMemberController.getTeamMemberInfo,
            aesEncryptResponse,
            sendResponse
        );

        this.router.post(
            '/add/onboarding/snapshot',
            aesDecryptRequest,
            this.daoProfileController.addSnapshot,
            aesEncryptResponse,
            sendResponse
        );

        //DAO partner
        // this.router.post('/partner/create', requireAuth, verifyAuth, this.daoPartnerController.createPartner ,aesEncryptResponse, sendResponse);
        // this.router.get('/partner/get/:daoId', requireAuth, verifyAuth, this.daoPartnerController.getPartner ,aesEncryptResponse, sendResponse);
        // this.router.delete(
        //   '/partner/delete/:daoId/:partnerId',
        //   adminRoleAuth,
        //   requireAuth,
        //   verifyAuth,
        //   this.daoPartnerController.deletePartner
        //  ,aesEncryptResponse, sendResponse);

        //DAO role
        this.router.post(
            '/role/create',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoRoleController.createDAORole,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/role/get/:daoId',
            viewAccess,
            requireVerifyAuth,
            this.daoRoleController.getDAORole,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/role/delete/:daoId/:roleId',
            manageDAOAccess,
            this.daoRoleController.deleteRole,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/role/createbulk',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoRoleController.createBulkRole,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/role/update',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoRoleController.updateDAORole,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/role/updatediscord',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoRoleController.updateDiscordRole,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/role/get/member/:daoId/:memberId',
            viewAccess,
            this.daoRoleController.getMemberRole,
            aesEncryptResponse,
            sendResponse
        );

        //Member Role

        this.router.post(
            '/memberrole/create',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoMemberRoleController.create,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/memberrole/delete/:memberRoleId',
            manageDAOAccess,
            this.daoMemberRoleController.delete,
            aesEncryptResponse,
            sendResponse
        );

        //DAO social
        this.router.post(
            '/social/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoSocialController.createSocial,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/social/get/:daoId',
            requireVerifyAuth,
            this.daoSocialController.getSocial,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/social/update',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoSocialController.updateSocial,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/social/delete/:daoId/:socialId',
            manageDAOAccess,
            this.daoSocialController.deleteSocial,
            aesEncryptResponse,
            sendResponse
        );

        //DAO partner social
        // this.router.post('/partnersocial/create', this.DAOPartnerSocialController.createPartnerSocial ,aesEncryptResponse, sendResponse);
        // this.router.get('/partnersocial/get/:daoId', this.DAOPartnerSocialController.getPartnerSocial ,aesEncryptResponse, sendResponse);
        // this.router.delete(
        //   '/partnersocial/delete/:daoId/:partnerSocialId',
        //   this.DAOPartnerSocialController.deletePartnerSocial
        //  ,aesEncryptResponse, sendResponse);
        // this.router.post('/partnersocial/update', this.DAOPartnerSocialController.updatePartnerSocial ,aesEncryptResponse, sendResponse);

        //Favourties
        this.router.post(
            '/favourites/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoFavouriteController.createFavourite,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/favourites/get/:memberId',
            requireVerifyAuth,
            this.daoFavouriteController.getFavourite,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/favourites/countfordao/:daoId',
            requireVerifyAuth,
            this.daoFavouriteController.countFavouriteForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/favourites/delete/:favouriteId',
            requireVerifyAuth,
            this.daoFavouriteController.deleteFavourite,
            aesEncryptResponse,
            sendResponse
        );

        //Token
        this.router.post(
            '/token/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoTokenController.create,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/token/get/:daoId',
            requireVerifyAuth,
            this.daoTokenController.getToken,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/token/delete/:tokenId',
            requireVerifyAuth,
            this.daoTokenController.delete,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/token/update',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoTokenController.update,
            aesEncryptResponse,
            sendResponse
        );

        //DAO Invite
        this.router.post(
            '/invite/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoInviteController.create,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/invite/add/member',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoInviteController.addMemberByInvite,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/invite/delete/:inviteId',
            requireVerifyAuth,
            this.daoInviteController.deleteInvite,
            aesEncryptResponse,
            sendResponse
        );

        //DAO Collaboration
        this.router.post(
            '/collaboration/create',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoCollaborationController.create,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/collaboration/update/status',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoCollaborationController.updateCollaborationStatus,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/collaboration/get/:daoId',
            requireVerifyAuth,
            this.daoCollaborationController.listForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/collaboration/delete/:collaborationId',
            manageDAOAccess,
            this.daoCollaborationController.deleteCollaboration,
            aesEncryptResponse,
            sendResponse
        );

        // DAO Collaboration Pass
        this.router.post(
            '/collaborationpass/create',
            aesDecryptRequest,
            this.daoCollaborationPassController.create,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/collaborationpass/get/:daoId',
            requireVerifyAuth,
            this.daoCollaborationPassController.getForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/collaborationpass/update',
            aesDecryptRequest,
            this.daoCollaborationPassController.update,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/collaborationpass/delete/:collaborationPassId',
            this.daoCollaborationPassController.deleteCollaborationPass,
            aesEncryptResponse,
            sendResponse
        );

        //Department
        this.router.post(
            '/department/onboarding/createbulk',
            aesDecryptRequest,
            this.daoDepartmentController.createDepartmentOnboarding,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/department/create',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoDepartmentController.createDepartment,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/department/get/:daoId',
            viewAccess,
            this.daoDepartmentController.listDepartmentForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/department/delete/:departmentId',
            manageDAOAccess,
            this.daoDepartmentController.deleteDepartment,
            aesEncryptResponse,
            sendResponse
        );

        // Blogs
        this.router.post(
            '/blog/create',
            aesDecryptRequest,
            manageDAOAccess,
            this.daoBlogController.createBlog,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/blog/get/:daoId',
            requireVerifyAuth,
            this.daoBlogController.listBlogForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/blog/delete/:blogId',
            manageDAOAccess,
            this.daoBlogController.deleteBlog,
            aesEncryptResponse,
            sendResponse
        );

        // Reviews
        this.router.post(
            '/review/create',
            aesDecryptRequest,
            requireVerifyAuth,
            this.daoReviewController.createReview,
            aesEncryptResponse,
            sendResponse
        );
        this.router.get(
            '/review/get/:daoId',
            requireVerifyAuth,
            this.daoReviewController.listReviewForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.delete(
            '/review/delete/:reviewId',
            requireVerifyAuth,
            this.daoReviewController.deleteReview,
            aesEncryptResponse,
            sendResponse
        );

        //alaytics
        this.router.get(
            '/analytics/dao/:daoId',
            this.analyticsController.getAnalyticsForDAO,
            aesEncryptResponse,
            sendResponse
        );
        this.router.post(
            '/analytics/dao/add',
            aesDecryptRequest,
            this.analyticsController.addAnalytics,
            aesEncryptResponse,
            sendResponse
        );
        //Adding the router to the app
        this.app.use('/api/dao', this.router);
    };
}
