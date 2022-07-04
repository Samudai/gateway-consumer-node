"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessRouter = void 0;
const express_1 = __importDefault(require("express"));
const accessRole_1 = require("../../controllers/amsController/accessRole");
const projectAccess_1 = require("../../controllers/amsController/projectAccess");
class AccessRouter {
    constructor(app) {
        this.accessRouter = () => {
            //Access Roles
            this.accessRoleRouter.post('/create', this.accessRoleController.createAccessRole);
            this.accessRoleRouter.get('/getall/:guildId', this.accessRoleController.getAccessForGuild);
            this.accessRoleRouter.get('/:roleId', this.accessRoleController.getAccessRoleById);
            this.accessRoleRouter.post('/update/:guildId', this.accessRoleController.updateAccessRole);
            this.accessRoleRouter.delete('/delete/:guildId/:roleId', this.accessRoleController.deleteAccessRole);
            this.accessRoleRouter.delete('/delete/:guildId', this.accessRoleController.deleteAccessForGuild);
            //Project Access
            this.projectAccessRoleRouter.post('/create', this.projectAccessController.createProjectAccess);
            this.projectAccessRoleRouter.get('/get/:projectId', this.projectAccessController.getProjectAccessForId);
            this.projectAccessRoleRouter.post('/update', this.projectAccessController.updateProjectAccess);
            this.projectAccessRoleRouter.delete('/delete/:projectId', this.projectAccessController.deleteProjectAccess);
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
