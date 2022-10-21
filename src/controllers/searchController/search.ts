import { Response, Request } from 'express';
import axios from 'axios';

export class SearchController {
    memberSearch = async (req: Request, res: Response) => {
        try {

            const query = req.params.query
            const skills: string[] = req.query.skills as string[];
            const team: string[] = req.query.team as string[];

            const memberSearchResult = await axios.post(`${process.env.SERVICE_MEMBER}/search/member/${query}`, {
                skills: skills,
                team: team,
            })

        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while searching',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };


    daoSearch = async (req: Request, res: Response) => { 

    }
}
