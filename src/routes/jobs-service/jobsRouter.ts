import express, { Express, Router } from 'express';
import { ApplicantController } from '../../controllers/jobsController/applicant';
import { JobsController } from '../../controllers/jobsController/jobs';
import { JobsProfileController } from '../../controllers/jobsController/jobsProfile';
import { SkillConroller } from '../../controllers/jobsController/skill';
import { TagController } from '../../controllers/jobsController/tag';
import { requireAuth } from '../../middlewares/requireAuth';
import { adminRoleAuth, memberRoleAuth } from '../../middlewares/roleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class JobsRouter {
  app: Express;

  private jobRouter: Router;
  private jobProfileRouter: Router;
  private skillRouter: Router;
  private tagRouter: Router;
  private applicantRouter: Router;

  private jobController: JobsController;
  private jobProfileController: JobsProfileController;
  private skillController: SkillConroller;
  private tagController: TagController;
  private applicantController: ApplicantController;

  constructor(app: Express) {
    this.app = app;

    this.jobRouter = express.Router();
    this.jobProfileRouter = express.Router();
    this.skillRouter = express.Router();
    this.tagRouter = express.Router();
    this.applicantRouter = express.Router();

    this.jobController = new JobsController();
    this.jobProfileController = new JobsProfileController();
    this.skillController = new SkillConroller();
    this.tagController = new TagController();
    this.applicantController = new ApplicantController();
  }

  jobsRouter = () => {
    //Jobs
    this.jobRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.jobController.createJob);
    this.jobRouter.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.jobController.updateJob);
    this.jobRouter.get('/get/:jobId', memberRoleAuth, requireAuth, verifyAuth, this.jobController.getJob);
    this.jobRouter.get('/list/:daoId', memberRoleAuth, requireAuth, verifyAuth, this.jobController.getJobsForDAO);
    this.jobRouter.get('/get/:memberId', memberRoleAuth, requireAuth, verifyAuth, this.jobController.getJobForMember);
    this.jobRouter.delete('/delete/:jobId', adminRoleAuth, requireAuth, verifyAuth, this.jobController.deleteJob);

    //Job Profile
    this.jobProfileRouter.get('/home', (req, res) => {
      res.send('Hello World');
    });
    this.jobProfileRouter.post(
      '/create',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.jobProfileController.createJobProfile
    );
    this.jobProfileRouter.get(
      '/list',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.jobProfileController.getJobProfileList
    );
    this.jobProfileRouter.delete(
      '/delete/:jobProfileId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.jobProfileController.deleteJobProfile
    );

    //Skill
    this.skillRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.skillController.createSkill);
    this.skillRouter.get('/list', memberRoleAuth, requireAuth, verifyAuth, this.skillController.getSkillList);
    this.skillRouter.delete(
      '/delete/:skillId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.skillController.deleteSkill
    );

    //Tag
    this.tagRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.tagController.createTag);
    this.tagRouter.get('/list', memberRoleAuth, requireAuth, verifyAuth, this.tagController.getTagList);
    this.tagRouter.delete('/delete/:tagId', this.tagController.deleteTag);

    //Applicant
    this.applicantRouter.post(
      '/create',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.createApplicant
    );
    this.applicantRouter.get(
      '/get/:applicantId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.getApplicant
    );

    this.applicantRouter.get(
      '/list/:jobId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.getApplicantsList
    );

    this.applicantRouter.get(
      '/list/member/:memberId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.getApplicantsListForMember
    );

    this.applicantRouter.delete(
      '/delete/:applicantId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.deleteApplicant
    );
    this.applicantRouter.get('/list/:jobId', memberRoleAuth, requireAuth, verifyAuth, this.applicantController.listApplicants);

    this.app.use('/api/jobs', this.jobRouter);
    this.app.use('/api/jobprofile', this.jobProfileRouter);
    this.app.use('/api/skill', this.skillRouter);
    this.app.use('/api/tag', this.tagRouter);
    this.app.use('/api/applicant', this.applicantRouter);
  };
}
