import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../helper/exceptionHandlerHelper';
import { AddSuccess, CreateSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../helper/SuccessHandler';
import { Provider } from './utils/types';

export class ProviderController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const provider: Provider = req.body.provider;
            const response = await axios.post(`${process.env.SERVICE_DAO}/provider/create`, {
                provider,
            });
            new AddSuccess(res, 'Provider', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Provider could not be added!'));
        }
    };

    getProviderForDao = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_DAO}/provider/list/${daoId}`);
            if (response.data.provider_list !== null) {
                new FetchSuccess(res, 'Provider for Dao', response.data.provider_list);
            } else {
                return res.status(200).send({
                    message: 'No Providers found',
                    data: { data: [] },
                });
            }
        } catch (err: any) {
            next(new ErrorException(err, 'Provider could not be Retrieved!'));
        }
    };

    updateProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const provider: Provider = req.body.provider;
            const response = await axios.post(`${process.env.SERVICE_DAO}/provider/update`, {
                provider,
            });
            new UpdateSuccess(res, 'Provider', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Provider could not be Updated!'));
        }
    };

    deleteProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const providerId = req.params.providerId;
            const response = await axios.delete(`${process.env.SERVICE_DAO}/provider/delete/${providerId}`);
            new DeleteSuccess(res, 'Provider', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Provider could not be Deleted!'));
        }
    };

    getChainList = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_MEMBER}/chain/list`);
            new FetchSuccess(res, 'ChainList', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Chain List could not be Retrieved!'));
        }
    };

    getDAODefaultProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_DAO}/provider/default/${daoId}`);
            new FetchSuccess(res, 'Default Provider', response.data.provider);
        } catch (err: any) {
            next(new ErrorException(err, 'Default Provider for Dao could not be Retrieved!'));
        }
    };

    updateDefaultProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const dao_id = req.body.daoId;
            const provider_id = req.body.providerId;
            const is_default = true;
            const response = await axios.post(`${process.env.SERVICE_DAO}/provider/update/default`, {
                dao_id,
                provider_id: provider_id.toString(),
                is_default,
            });
            new UpdateSuccess(res, 'Default Provider', response);
        } catch (err: any) {
            next(new ErrorException(err, 'Default Provider could not be Updated!'));
        }
    };
}
