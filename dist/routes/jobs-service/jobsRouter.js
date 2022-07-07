"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobsRouter = void 0;
const express_1 = __importDefault(require("express"));
const applicant_1 = require("../../controllers/jobsController/applicant");
const jobs_1 = require("../../controllers/jobsController/jobs");
const jobsProfile_1 = require("../../controllers/jobsController/jobsProfile");
const skill_1 = require("../../controllers/jobsController/skill");
const tag_1 = require("../../controllers/jobsController/tag");
const requireAuth_1 = require("../../middlewares/requireAuth");
const roleAuth_1 = require("../../middlewares/roleAuth");
const verifyAuth_1 = require("../../middlewares/verifyAuth");
class JobsRouter {
    constructor(app) {
        this.jobsRouter = () => {
            //Jobs
            this.jobRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobController.createJob);
            this.jobRouter.post('/update', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobController.updateJob);
            this.jobRouter.get('/get/:jobId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobController.getJob);
            this.jobRouter.get('/get/:memberId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobController.getJobForMember);
            this.jobRouter.delete('/delete/:jobId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobController.deleteJob);
            //Job Profile
            this.jobProfileRouter.get('/home', (req, res) => {
                res.send('Hello World');
            });
            this.jobProfileRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobProfileController.createJobProfile);
            this.jobProfileRouter.get('/list', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobProfileController.getJobProfileList);
            this.jobProfileRouter.delete('/delete/:jobProfileId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.jobProfileController.deleteJobProfile);
            //Skill
            this.skillRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.skillController.createSkill);
            this.skillRouter.get('/list', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.skillController.getSkillList);
            this.skillRouter.delete('/delete/:skillId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.skillController.deleteSkill);
            //Tag
            this.tagRouter.post('/create', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.tagController.createTag);
            this.tagRouter.get('/list', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.tagController.getTagList);
            this.tagRouter.delete('/delete/:tagId', this.tagController.deleteTag);
            //Applicant
            this.applicantRouter.post('/create', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.applicantController.createApplicant);
            this.applicantRouter.get('/get/:applicantId', roleAuth_1.memberRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.applicantController.getApplicant);
            this.applicantRouter.delete('/delete/:applicantId', roleAuth_1.adminRoleAuth, requireAuth_1.requireAuth, verifyAuth_1.verifyAuth, this.applicantController.deleteApplicant);
            this.app.use('/api/jobs', this.jobRouter);
            this.app.use('/api/jobprofile', this.jobProfileRouter);
            this.app.use('/api/skill', this.skillRouter);
            this.app.use('/api/tag', this.tagRouter);
            this.app.use('/api/applicant', this.applicantRouter);
        };
        this.app = app;
        this.jobRouter = express_1.default.Router();
        this.jobProfileRouter = express_1.default.Router();
        this.skillRouter = express_1.default.Router();
        this.tagRouter = express_1.default.Router();
        this.applicantRouter = express_1.default.Router();
        this.jobController = new jobs_1.JobsController();
        this.jobProfileController = new jobsProfile_1.JobsProfileController();
        this.skillController = new skill_1.SkillConroller();
        this.tagController = new tag_1.TagController();
        this.applicantController = new applicant_1.ApplicantController();
    }
}
exports.JobsRouter = JobsRouter;
