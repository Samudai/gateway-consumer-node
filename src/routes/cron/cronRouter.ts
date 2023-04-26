import cron from "node-cron";
import { MostActiveController } from '../../controllers/cronController/mostActive';

export class CronRouter{

    private mostActiveController : MostActiveController;

    constructor() {
        this.mostActiveController = new MostActiveController();
    }

    cronRouter = () => {
        cron.schedule('0 22 * * *', () => {
            this.mostActiveController.mostActiveDAOCron();
            this.mostActiveController.mostActiveContributorCron();
        })
    }
}