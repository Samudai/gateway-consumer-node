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
class DAORouter {
    constructor(app) {
        this.daoRouter = () => {
            //DAOProfile
            this.router.post('/create', this.daoProfileController.createDaoProfile);
            this.router.get('/get/:daoId', this.daoProfileController.getDaoProfile);
            this.router.post('/update', this.daoProfileController.updateDaoProfile);
            //DAO member
            this.router.post('/member/create', this.daoMemberController.createDaoMember);
            this.router.get('/member/get/:daoId', this.daoMemberController.getDaoMember);
            this.router.delete('/member/delete/:daoId/:memberId', this.daoMemberController.deleteDaoMember);
            //DAO partner
            this.router.post('/partner/create', this.daoPartnerController.createPartner);
            this.router.get('/partner/get/:daoId', this.daoPartnerController.getPartner);
            this.router.delete('/partner/delete/:daoId/:partnerId', this.daoPartnerController.deletePartner);
            //DAO role
            this.router.post('/role/create', this.daoRoleController.createDaoRole);
            this.router.get('/role/get/:daoId', this.daoRoleController.getDaoRole);
            this.router.delete('/role/delete/:daoId/:roleId', this.daoRoleController.deleteRole);
            //Adding the router to the app
            this.app.use('/api/dao', this.router);
        };
        this.app = app;
        this.router = express_1.default.Router();
        this.daoProfileController = new dao_1.DAOProfileController();
        this.daoMemberController = new daoMember_1.DAOMemberController();
        this.daoPartnerController = new daoPartner_1.DAOPartnerController();
        this.daoRoleController = new daoRole_1.DAORoleController();
    }
}
exports.DAORouter = DAORouter;
