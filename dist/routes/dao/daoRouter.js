"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DAORouter = void 0;
const express_1 = __importDefault(require("express"));
const dao_1 = require("../../controllers/daoControllers/dao");
const daoMember_1 = require("../../controllers/daoControllers/daoMember");
const daoRole_1 = require("../../controllers/daoControllers/daoRole");
const daoPartner_1 = require("../../controllers/daoControllers/daoPartner");
const daoPartnerSocial_1 = require("../../controllers/daoControllers/daoPartnerSocial");
const daoSocial_1 = require("../../controllers/daoControllers/daoSocial");
const requireAuth_1 = require("../../middlewares/requireAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
class DAORouter {
    constructor(app) {
        this.daoRouter = () => {
            //DAOProfile
            this.router.post('/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoProfileController.createDaoProfile);
            this.router.get('/get/:daoId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoProfileController.getDaoProfile);
            this.router.post('/update', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoProfileController.updateDaoProfile);
            //DAO member
            this.router.post('/member/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoMemberController.createDaoMember);
            this.router.get('/member/get/:daoId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoMemberController.getDaoMember);
            this.router.delete('/member/delete/:daoId/:memberId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoMemberController.deleteDaoMember);
            //DAO partner
            this.router.post('/partner/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoPartnerController.createPartner);
            this.router.get('/partner/get/:daoId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoPartnerController.getPartner);
            this.router.delete('/partner/delete/:daoId/:partnerId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoPartnerController.deletePartner);
            //DAO role
            this.router.post('/role/create', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoRoleController.createDaoRole);
            this.router.get('/role/get/:daoId', requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoRoleController.getDaoRole);
            this.router.delete('/role/delete/:daoId/:roleId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.daoRoleController.deleteRole);
            //DAO social
            this.router.post('/social/create', this.daoSocialController.createSocial);
            this.router.get('/social/get/:daoId', this.daoSocialController.getSocial);
            this.router.post('/social/update', this.daoSocialController.updateSocial);
            this.router.delete('/social/delete/:daoId/:socialId', this.daoSocialController.deleteSocial);
            //DAO partner social
            this.router.post('/partnersocial/create', this.DAOPartnerSocialController.createPartnerSocial);
            this.router.get('/partnersocial/get/:daoId', this.DAOPartnerSocialController.getPartnerSocial);
            this.router.delete('/partnersocial/delete/:daoId/:partnerSocialId', this.DAOPartnerSocialController.deletePartnerSocial);
            this.router.post('/partnersocial/update', this.DAOPartnerSocialController.updatePartnerSocial);
            //Adding the router to the app
            this.app.use('/api/dao', this.router);
        };
        this.app = app;
        this.router = express_1.default.Router();
        this.daoMemberRouter = express_1.default.Router();
        this.daoProfileController = new dao_1.DAOProfileController();
        this.daoMemberController = new daoMember_1.DAOMemberController();
        this.daoPartnerController = new daoPartner_1.DAOPartnerController();
        this.daoRoleController = new daoRole_1.DAORoleController();
        this.daoSocialController = new daoSocial_1.DAOSocialController();
        this.DAOPartnerSocialController = new daoPartnerSocial_1.DAOPartnerSocialController();
    }
}
exports.DAORouter = DAORouter;
