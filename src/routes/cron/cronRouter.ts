import cron from "node-cron";
import { MostActiveController } from '../../controllers/cronController/mostActive';
import { MostViewedController } from "../../controllers/cronController/mostViewed";
import { PendingProposalsController } from "../../controllers/cronController/pendingProposal";
export class CronRouter{

    private mostActiveController : MostActiveController;
    private mostViewedController : MostViewedController;
    private pendingProposalsController : PendingProposalsController
    

    constructor() {
        this.mostActiveController = new MostActiveController();
        this.mostViewedController = new MostViewedController();
        this.pendingProposalsController = new PendingProposalsController();
    }

    cronRouter = () => {

        cron.schedule('0 0 23 * * *', () => {
            this.mostActiveController.mostActiveDAOCron();
            this.mostActiveController.mostActiveContributorCron();
            this.mostViewedController.mostViewedDAOCron();
            this.mostViewedController.mostViewedContributorCron();
            this.pendingProposalsController.pendingProposalCron();
        })
    }
}