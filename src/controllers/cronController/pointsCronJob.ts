import axios from 'axios';
import { CronEnums } from '@samudai_xyz/gateway-consumer-types';

export class PointCronController {
    guildMetricCron = async () => {
        try {
            const result = await axios.get(`${process.env.SERVICE_DISCORD}/point/discord/addMetric`);
            if (result) {
                console.log('New Most Active data added Successfully!');
            }
        } catch (err: any) {
            console.log('error adding new most active data', err);
        }
    };
}
