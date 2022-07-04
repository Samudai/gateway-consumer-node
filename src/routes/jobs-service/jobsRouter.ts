import express, { Express, Router } from 'express';
import { ApplicantController } from '../../controllers/jobsController/applicant';
import { JobsController } from '../../controllers/jobsController/jobs';
import { JobsProfileController } from '../../controllers/jobsController/jobsProfile';
import { SkillConroller } from '../../controllers/jobsController/skill';
import { TagController } from '../../controllers/jobsController/tag';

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
    this.jobRouter.post('/create', this.jobController.createJob);
    this.jobRouter.post('/update/', this.jobController.updateJob);
    this.jobRouter.get('/get/:jobId', this.jobController.getJob);
    this.jobRouter.get('/get/:memberId', this.jobController.getJobForMember);
    this.jobRouter.delete('/delete/:jobId', this.jobController.deleteJob);

    //Job Profile
    this.jobProfileRouter.post('/create', this.jobProfileController.createJobProfile);
    this.jobProfileRouter.get('/list', this.jobProfileController.getJobProfileList);
    this.jobProfileRouter.delete('/delete/:jobProfileId', this.jobProfileController.deleteJobProfile);

    //Skill
    this.skillRouter.post('/create', this.skillController.createSkill);
    this.skillRouter.get('/list', this.skillController.getSkillList);
    this.skillRouter.delete('/delete/:skillId', this.skillController.deleteSkill);

    //Tag
    this.tagRouter.post('/create', this.tagController.createTag);
    this.tagRouter.get('/list', this.tagController.getTagList);
    this.tagRouter.delete('/delete/:tagId', this.tagController.deleteTag);

    //Applicant
    this.applicantRouter.post('/create', this.applicantController.createApplicant);
    this.applicantRouter.get('/get/:applicantId', this.applicantController.getApplicant);
    this.applicantRouter.delete('/delete/:applicantId', this.applicantController.deleteApplicant);

    this.app.use('/api/jobs', this.jobRouter);
    this.app.use('/api/jobprofile', this.jobProfileRouter);
    this.app.use('/api/skill', this.skillRouter);
    this.app.use('/api/tag', this.tagRouter);
  };
}
