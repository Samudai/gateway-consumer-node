import { Response, Request } from 'express';
import axios from 'axios';
import { Provider } from './utils/types';

export class ProviderController {
    create = async (req: Request, res: Response) => {
        try {
            const provider: Provider = req.body.provider;
            const response = await axios.post(`${process.env.SERVICE_PAYMENT}/provider/add`, {
                provider,
            });
            res.status(200).send({
                message: 'Provider added successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Provider could not be added!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Provider',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getProviderForDao = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_PAYMENT}/provider/get/dao/${daoId}`);
            res.status(200).send({
                message: 'Providers retrieved successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Providers could not be retrieved!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Provider',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    updateProvider = async (req: Request, res: Response) => {
        try {
            const provider: Provider = req.body.provider;
            const response = await axios.post(`${process.env.SERVICE_PAYMENT}/provider/update`, {
                provider,
            });
            res.status(200).send({
                message: 'Provider updated successfully',
                data: response.data.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Provider could not be updated!',
                    error: err.response.data.error,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Provider',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    deleteProvider = async (req: Request, res: Response) => {
        try {
            const providerId = req.params.providerId;
            const response = await axios.delete(`${process.env.SERVICE_PAYMENT}/provider/delete/${providerId}`);
            res.status(200).send({
                message: 'Provider deleted successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Provider could not be deleted!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Provider',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getChainList = async (req: Request, res: Response) => {
        try {
            const response = await axios.get(`${process.env.SERVICE_MEMBER}/chain/list`);
            res.status(200).send({
                message: 'Chain list retrieved successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Chain list could not be retrieved!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Chain list',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    getDAODefaultProvider = async (req: Request, res: Response) => {
        try {
            const daoId = req.params.daoId;
            const response = await axios.get(`${process.env.SERVICE_PAYMENT}/provider/get/default/${daoId}`);
            res.status(200).send({
                message: 'Default provider retrieved successfully',
                data: response.data.data[0],
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Default provider could not be retrieved!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Default provider',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };

    updateDefaultProvider = async (req: Request, res: Response) => {
        try {
            const daoId = req.body.daoId;
            const providerId = req.body.providerId;
            const response = await axios.post(`${process.env.SERVICE_PAYMENT}/provider/update/default`, {
                daoId,
                providerId,
            });
            res.status(200).send({
                message: 'Default provider updated successfully',
                data: response.data,
            });
        } catch (err: any) {
            if (err.response) {
                return res.status(400).send({
                    message: 'Default provider could not be updated!',
                    error: err.response.data,
                });
            } else if (err.request) {
                return res.status(500).send({
                    message: 'Error while requesting data from Default provider',
                    error: JSON.stringify(err.request),
                });
            }
        }
    };
}
