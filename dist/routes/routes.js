"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Routes = void 0;
const notFoundError_1 = require("../errors/notFoundError");
const errorHandler_1 = require("../middlewares/errorHandler");
const accessRouter_1 = require("./accessManagement/accessRouter");
const daoRouter_1 = require("./dao/daoRouter");
const jobsRouter_1 = require("./jobs-service/jobsRouter");
const memberRouter_1 = require("./member/memberRouter");
const projectManagementRouter_1 = require("./projectManagement/projectManagementRouter");
class Routes {
    constructor(app) {
        this.routesConfig = () => {
            this.daoRouter.daoRouter();
            this.memberRouter.memberRouter();
            this.accessRouter.accessRouter();
            this.projectManagementRouter.projectManagementRouter();
            this.jobsRouter.jobsRouter();
            this.app.get('*', (req, res) => {
                throw new notFoundError_1.NotFoundError();
            });
            this.app.use(errorHandler_1.errorHandler);
        };
        this.app = app;
        this.daoRouter = new daoRouter_1.DAORouter(this.app);
        this.memberRouter = new memberRouter_1.MemberRouter(this.app);
        this.accessRouter = new accessRouter_1.AccessRouter(this.app);
        this.projectManagementRouter = new projectManagementRouter_1.ProjectManagementRouter(this.app);
        this.jobsRouter = new jobsRouter_1.JobsRouter(this.app);
    }
}
exports.Routes = Routes;
