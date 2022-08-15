import express, { Express, Router } from 'express';
import { ApplicantController } from '../../controllers/jobsController/applicant';
import { BountyController } from '../../controllers/jobsController/bounty';
import { JobsFavouriteController } from '../../controllers/jobsController/favourite';
import { JobsController } from '../../controllers/jobsController/jobs';
import { JobsProfileController } from '../../controllers/jobsController/jobsProfile';
import { SkillConroller } from '../../controllers/jobsController/skill';
import { SubmissionController } from '../../controllers/jobsController/submissions';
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
  private bountyRouter: Router;
  private submissionRouter: Router;
  private favouriteRouter: Router;

  private jobController: JobsController;
  private jobProfileController: JobsProfileController;
  private skillController: SkillConroller;
  private tagController: TagController;
  private applicantController: ApplicantController;
  private bountyController: BountyController;
  private submissionController: SubmissionController;
  private favouriteController: JobsFavouriteController;

  constructor(app: Express) {
    this.app = app;

    this.jobRouter = express.Router();
    this.jobProfileRouter = express.Router();
    this.skillRouter = express.Router();
    this.tagRouter = express.Router();
    this.applicantRouter = express.Router();
    this.bountyRouter = express.Router();
    this.submissionRouter = express.Router();
    this.favouriteRouter = express.Router();

    this.jobController = new JobsController();
    this.jobProfileController = new JobsProfileController();
    this.skillController = new SkillConroller();
    this.tagController = new TagController();
    this.applicantController = new ApplicantController();
    this.bountyController = new BountyController();
    this.submissionController = new SubmissionController();
    this.favouriteController = new JobsFavouriteController();
  }

  jobsRouter = () => {
    //Jobs
    this.jobRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.jobController.createJob);
    this.jobRouter.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.jobController.updateJob);
    this.jobRouter.get('/get/:jobId', memberRoleAuth, requireAuth, verifyAuth, this.jobController.getJob);
    this.jobRouter.get('/list/:daoId', memberRoleAuth, requireAuth, verifyAuth, this.jobController.getJobsForDAO);
    this.jobRouter.get('/get/:memberId', memberRoleAuth, requireAuth, verifyAuth, this.jobController.getJobForMember);
    this.jobRouter.delete('/delete/:jobId', adminRoleAuth, requireAuth, verifyAuth, this.jobController.deleteJob);
    this.jobRouter.post('/listformember', memberRoleAuth, requireAuth, verifyAuth, this.jobController.listForMember);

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
    // this.skillRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.skillController.createSkill);
    this.skillRouter.get('/list/job', memberRoleAuth, requireAuth, verifyAuth, this.skillController.getSkillListForJob);
    this.skillRouter.get(
      '/list/bounty',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.skillController.getSkillListForBounty
    );
    //this.skillRouter.delete(
    //   '/delete/:skillId',
    //   adminRoleAuth,
    //   requireAuth,
    //   verifyAuth,
    //   this.skillController.deleteSkill
    // );

    //Tag
    //this.tagRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.tagController.createTag);
    this.tagRouter.get('/list/job', memberRoleAuth, requireAuth, verifyAuth, this.tagController.getTagListForJob);
    this.tagRouter.get('/list/bounty', memberRoleAuth, requireAuth, verifyAuth, this.tagController.getTagListForBounty);
    //this.tagRouter.delete('/delete/:tagId', this.tagController.deleteTag);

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

    this.applicantRouter.get(
      '/list/clan/:clanId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.getApplicantsListForClan
    );

    this.applicantRouter.post(
      '/update',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.applicantController.updateApplicant
    );

    //Bounty
    this.bountyRouter.post('/create', adminRoleAuth, requireAuth, verifyAuth, this.bountyController.create);
    this.bountyRouter.get('/:bountyId', memberRoleAuth, requireAuth, verifyAuth, this.bountyController.getBountyById);
    this.bountyRouter.get(
      '/list/:projectId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.bountyController.listBountyForProject
    );
    this.bountyRouter.get(
      '/list/created/:memberId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.bountyController.listCreatedBountyByMember
    );
    this.bountyRouter.post(
      '/list/member',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.bountyController.listForMember
    );
    this.bountyRouter.post('/update', adminRoleAuth, requireAuth, verifyAuth, this.bountyController.updateBounty);
    this.bountyRouter.delete(
      '/delete/:bountyId',
      adminRoleAuth,
      requireAuth,
      verifyAuth,
      this.bountyController.deleteBounty
    );

    //Submission
    this.submissionRouter.post('/create', memberRoleAuth, requireAuth, verifyAuth, this.submissionController.create);
    this.submissionRouter.get(
      '/get/:submissionId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.submissionController.getSubmissionById
    );
    this.submissionRouter.get(
      '/list/bounty/:bountyId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.submissionController.getSubmissionsByBounty
    );
    this.submissionRouter.get(
      '/list/member/:memberId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.submissionController.getSubmissionsByMember
    );
    this.submissionRouter.get(
      '/list/clan/:clanId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.submissionController.getSubmissionsByClan
    );
    this.submissionRouter.post(
      '/review',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.submissionController.reviewSubmission
    );
    this.submissionRouter.delete(
      '/delete/:submissionId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.submissionController.deleteSubmission
    );

    //Favourtie
    this.favouriteRouter.post('/create', memberRoleAuth, requireAuth, verifyAuth, this.favouriteController.create);
    this.favouriteRouter.get(
      '/get/member/:memberId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.favouriteController.getFavouriteForMember
    );
    this.favouriteRouter.get(
      '/get/count/:jobId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.favouriteController.getCountForJob
    );
    this.favouriteRouter.delete(
      '/delete/:favouriteId',
      memberRoleAuth,
      requireAuth,
      verifyAuth,
      this.favouriteController.deleteFavourite
    );

    this.app.use('/api/jobs', this.jobRouter);
    this.app.use('/api/jobprofile', this.jobProfileRouter);
    this.app.use('/api/skill', this.skillRouter);
    this.app.use('/api/tag', this.tagRouter);
    this.app.use('/api/applicant', this.applicantRouter);
  };
}
