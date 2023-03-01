import axios from 'axios';
import { NextFunction, Request, Response } from 'express';
import ErrorException from '../../errors/exceptionHandlerHelper';
import { AddSuccess, DeleteSuccess, FetchSuccess, UpdateSuccess } from '../../lib/helper/Responsehandler';
import { Provider } from './utils/types';

export class ProviderController {
    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const provider: Provider = req.body.provider;
            const response = await axios.post(`${process.env.SERVICE_DAO}/provider/create`, {
                provider,
            });
            return new AddSuccess(res, 'Provider', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Provider could not be added!'));
        }
    };

    getProviderForDAO = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_DAO}/provider/list/${daoId}`);
            if (response.data.provider_list !== null) {
                return new FetchSuccess(res, 'Provider for DAO', {
                    data: { data: { data: response.data.provider_list } },
                });
            }
            return new FetchSuccess(res, 'Provider for DAO', []);
        } catch (err: any) {
            return next(new ErrorException(err, 'Provider could not be Retrieved!'));
        }
    };

    updateProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const provider: Provider = req.body.provider;
            const response = await axios.post(`${process.env.SERVICE_DAO}/provider/update`, {
                provider,
            });
            return new UpdateSuccess(res, 'Provider', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Provider could not be Updated!'));
        }
    };

    deleteProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const providerId = req.params.providerId;
            const response = await axios.delete(`${process.env.SERVICE_DAO}/provider/delete/${providerId}`);
            return new DeleteSuccess(res, 'Provider', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Provider could not be Deleted!'));
        }
    };

    getChainList = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_MEMBER}/chain/list`);
            return new FetchSuccess(res, 'ChainList', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Chain List could not be Retrieved!'));
        }
    };

    getDAODefaultProvider = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_DAO}/provider/default/${daoId}`);
            return new FetchSuccess(res, 'Default Provider', response.data.provider);
        } catch (err: any) {
            return next(new ErrorException(err, 'Default Provider for DAO could not be Retrieved!'));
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
            return new UpdateSuccess(res, 'Default Provider', response);
        } catch (err: any) {
            return next(new ErrorException(err, 'Default Provider could not be Updated!'));
        }
    };
}
