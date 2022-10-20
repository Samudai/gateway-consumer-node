import express, { Express, Router } from 'express';
import { ApplicantController } from '../../controllers/jobsController/applicant';
import { BountyController } from '../../controllers/jobsController/bounty';
import { JobsFavouriteController } from '../../controllers/jobsController/favourite';
import { JobFileController } from '../../controllers/jobsController/jobfile';
import { JobsController } from '../../controllers/jobsController/jobs';
import { SkillConroller } from '../../controllers/jobsController/skill';
import { SubmissionController } from '../../controllers/jobsController/submissions';
import { TagController } from '../../controllers/jobsController/tag';
import { requireAuth } from '../../middlewares/requireAuth';
import {} from '../../middlewares/DAORoleAuth';
import { verifyAuth } from '../../middlewares/verifyAuth';

export class JobsRouter {
    app: Express;

    private jobRouter: Router;
    private skillRouter: Router;
    private tagRouter: Router;
    private applicantRouter: Router;
    private bountyRouter: Router;
    private submissionRouter: Router;
    private favouriteRouter: Router;
    private jobFileRouter: Router;
    private bountyFileRouter: Router;

    private jobController: JobsController;
    private skillController: SkillConroller;
    private tagController: TagController;
    private applicantController: ApplicantController;
    private bountyController: BountyController;
    private submissionController: SubmissionController;
    private favouriteController: JobsFavouriteController;
    private jobFileController: JobFileController;

    constructor(app: Express) {
        this.app = app;

        this.jobRouter = express.Router();
        this.skillRouter = express.Router();
        this.tagRouter = express.Router();
        this.applicantRouter = express.Router();
        this.bountyRouter = express.Router();
        this.submissionRouter = express.Router();
        this.favouriteRouter = express.Router();
        this.jobFileRouter = express.Router();
        this.bountyFileRouter = express.Router();

        this.jobController = new JobsController();
        this.skillController = new SkillConroller();
        this.tagController = new TagController();
        this.applicantController = new ApplicantController();
        this.bountyController = new BountyController();
        this.submissionController = new SubmissionController();
        this.favouriteController = new JobsFavouriteController();
        this.jobFileController = new JobFileController();
    }

    jobsRouter = () => {
        //Jobs
        this.jobRouter.post('/create', requireAuth, verifyAuth, this.jobController.createJob);
        this.jobRouter.post('/update', requireAuth, verifyAuth, this.jobController.updateJob);
        this.jobRouter.get('/get/:jobId', requireAuth, verifyAuth, this.jobController.getJob);
        this.jobRouter.get('/list/:daoId', requireAuth, verifyAuth, this.jobController.getJobsForDAO);
        this.jobRouter.get(
            '/getjobsbymember/:memberId',

            requireAuth,
            verifyAuth,
            this.jobController.getJobCreatedByMember
        );
        this.jobRouter.delete('/delete/:jobId', requireAuth, verifyAuth, this.jobController.deleteJob);
        this.jobRouter.post(
            '/list/projects/member',

            requireAuth,
            verifyAuth,
            this.jobController.listProjectJobsForMember
        );
        this.jobRouter.post(
            '/list/tasks/member',

            requireAuth,
            verifyAuth,
            this.jobController.listTaskJobsForMember
        );

        //Job file
        this.jobFileRouter.post('/create', requireAuth, verifyAuth, this.jobFileController.createJobFile);
        this.jobFileRouter.post('/get/:jobId', requireAuth, verifyAuth, this.jobFileController.getJobFiles);
        this.jobFileRouter.delete('/delete/:fileId', requireAuth, verifyAuth, this.jobFileController.deleteFile);

        //Skill
        // this.skillRouter.post('/create',requireAuth, verifyAuth, this.skillController.createSkill);
        this.skillRouter.get('/list/job', requireAuth, verifyAuth, this.skillController.getSkillListForJob);
        this.skillRouter.get(
            '/list/bounty',

            requireAuth,
            verifyAuth,
            this.skillController.getSkillListForBounty
        );
        //this.skillRouter.delete(
        //   '/delete/:skillId',
        //      //   requireAuth,
        //   verifyAuth,
        //   this.skillController.deleteSkill
        // );

        //Tag
        //this.tagRouter.post('/create',requireAuth, verifyAuth, this.tagController.createTag);
        this.tagRouter.get('/list/job', requireAuth, verifyAuth, this.tagController.getTagListForJob);
        this.tagRouter.get('/list/bounty', requireAuth, verifyAuth, this.tagController.getTagListForBounty);
        //this.tagRouter.delete('/delete/:tagId', this.tagController.deleteTag);

        //Applicant
        this.applicantRouter.post(
            '/create',

            requireAuth,
            verifyAuth,
            this.applicantController.createApplicant
        );
        this.applicantRouter.get(
            '/get/:applicantId',

            requireAuth,
            verifyAuth,
            this.applicantController.getApplicant
        );

        this.applicantRouter.get(
            '/list/:jobId',

            requireAuth,
            verifyAuth,
            this.applicantController.getApplicantsList
        );

        this.applicantRouter.get(
            '/list/member/:memberId',

            requireAuth,
            verifyAuth,
            this.applicantController.getApplicantsListForMember
        );

        this.applicantRouter.delete(
            '/delete/:applicantId',
            requireAuth,
            verifyAuth,
            this.applicantController.deleteApplicant
        );

        this.applicantRouter.get(
            '/list/clan/:clanId',

            requireAuth,
            verifyAuth,
            this.applicantController.getApplicantsListForClan
        );

        this.applicantRouter.post('/update', requireAuth, verifyAuth, this.applicantController.updateApplicant);

        //Bounty
        this.bountyRouter.post('/create', requireAuth, verifyAuth, this.bountyController.create);
        this.bountyRouter.get('/:bountyId', requireAuth, verifyAuth, this.bountyController.getBountyById);
        this.bountyRouter.get(
            '/list/:projectId',

            requireAuth,
            verifyAuth,
            this.bountyController.listBountyForProject
        );
        this.bountyRouter.get(
            '/list/created/:memberId',

            requireAuth,
            verifyAuth,
            this.bountyController.listCreatedBountyByMember
        );
        this.bountyRouter.post(
            '/list/member',

            requireAuth,
            verifyAuth,
            this.bountyController.listForMember
        );
        this.bountyRouter.post('/update', requireAuth, verifyAuth, this.bountyController.updateBounty);
        this.bountyRouter.delete('/delete/:bountyId', requireAuth, verifyAuth, this.bountyController.deleteBounty);

        //Bounty file Router
        this.bountyFileRouter.post('/create', requireAuth, verifyAuth, this.bountyController.bountyFileCreate);
        this.bountyFileRouter.get(
            '/list/:bountyId',

            requireAuth,
            verifyAuth,
            this.bountyController.getBountyFile
        );
        this.bountyFileRouter.delete(
            '/delete/:fileId',
            requireAuth,
            verifyAuth,
            this.bountyController.deleteBountyFile
        );

        /**
         * Submissions
         */
        this.submissionRouter.post('/create', requireAuth, verifyAuth, this.submissionController.create);
        this.submissionRouter.get(
            '/get/:submissionId',

            requireAuth,
            verifyAuth,
            this.submissionController.getSubmissionById
        );
        this.submissionRouter.get(
            '/list/bounty/:bountyId',

            requireAuth,
            verifyAuth,
            this.submissionController.getSubmissionsByBounty
        );
        this.submissionRouter.get(
            '/list/member/:memberId',

            requireAuth,
            verifyAuth,
            this.submissionController.getSubmissionsByMember
        );
        this.submissionRouter.get(
            '/list/clan/:clanId',

            requireAuth,
            verifyAuth,
            this.submissionController.getSubmissionsByClan
        );
        this.submissionRouter.post(
            '/review',

            requireAuth,
            verifyAuth,
            this.submissionController.reviewSubmission
        );
        this.submissionRouter.delete(
            '/delete/:submissionId',

            requireAuth,
            verifyAuth,
            this.submissionController.deleteSubmission
        );

        //Favourtie
        this.favouriteRouter.post('/create', requireAuth, verifyAuth, this.favouriteController.create);
        this.favouriteRouter.get(
            '/get/member/:memberId',

            requireAuth,
            verifyAuth,
            this.favouriteController.getFavouriteForMember
        );
        this.favouriteRouter.get(
            '/get/count/:jobId',

            requireAuth,
            verifyAuth,
            this.favouriteController.getCountForJob
        );
        this.favouriteRouter.delete(
            '/delete/:favouriteId',

            requireAuth,
            verifyAuth,
            this.favouriteController.deleteFavourite
        );

        this.app.use('/api/jobs', this.jobRouter);
        this.app.use('/api/skill', this.skillRouter);
        this.app.use('/api/tag', this.tagRouter);
        this.app.use('/api/applicant', this.applicantRouter);
        this.app.use('/api/bounty', this.bountyRouter);
        this.app.use('/api/bountyFile', this.bountyFileRouter);
        this.app.use('/api/submission', this.submissionRouter);
        this.app.use('/api/favourite', this.favouriteRouter);
    };
}
