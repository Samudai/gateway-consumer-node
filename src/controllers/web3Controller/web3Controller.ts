import { Request, Response } from 'express';
import axios from 'axios';

export class Web3Controller {
    getTokenFromContract = async (req: Request, res: Response) => {
        try {
            const contractAddress = req.params.address;

            const data = JSON.stringify({
                query: `{
               token(id: "${contractAddress}"){
                 name
                 symbol
               }
              }`,
                variables: {},
            });

            const config = {
                method: 'post',
                url: 'https://api.thegraph.com/subgraphs/name/uniswap/uniswap-v2',
                headers: {
                    'Content-Type': 'application/json',
                },
                data: data,
            };

            const result = await axios(config);

            res.status(200).send({ message: 'Token from contract', data: result.data.data.token });
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while getting token from contract',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
