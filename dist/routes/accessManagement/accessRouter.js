"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessRouter = void 0;
const express_1 = __importDefault(require("express"));
const accessRole_1 = require("../../controllers/amsController/accessRole");
const projectAccess_1 = require("../../controllers/amsController/projectAccess");
const requireAuth_1 = require("../../middlewares/requireAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
class AccessRouter {
    constructor(app) {
        this.accessRouter = () => {
            //Access Roles
            this.accessRoleRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.accessRoleController.createAccessRole);
            this.accessRoleRouter.get('/getall/:guildId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.accessRoleController.getAccessForGuild);
            this.accessRoleRouter.get('/:roleId', this.accessRoleController.getAccessRoleById);
            this.accessRoleRouter.post('/update/:guildId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.accessRoleController.updateAccessRole);
            this.accessRoleRouter.delete('/delete/:guildId/:roleId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.accessRoleController.deleteAccessRole);
            this.accessRoleRouter.delete('/delete/:guildId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.accessRoleController.deleteAccessForGuild);
            //Project Access
            this.projectAccessRoleRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectAccessController.createProjectAccess);
            this.projectAccessRoleRouter.get('/get/:projectId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectAccessController.getProjectAccessForId);
            this.projectAccessRoleRouter.post('/update', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectAccessController.updateProjectAccess);
            this.projectAccessRoleRouter.delete('/delete/:projectId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.projectAccessController.deleteProjectAccess);
            //Adding the accessRoleRouter to the app
            this.app.use('/api/access', this.accessRoleRouter);
            this.app.use('/api/projectaccess', this.projectAccessRoleRouter);
        };
        this.app = app;
        this.accessRoleRouter = express_1.default.Router();
        this.projectAccessRoleRouter = express_1.default.Router();
        this.accessRoleController = new accessRole_1.AccessRoleController();
        this.projectAccessController = new projectAccess_1.ProjectAccessController();
    }
}
exports.AccessRouter = AccessRouter;
