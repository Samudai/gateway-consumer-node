import { Response, Request } from 'express';
import axios from 'axios';
import { uploadFileToSpaces } from '../../lib/spacesFileUpload';

export class SpacesFileUploadController {
    uploadFile = async (req: Request, res: Response) => {
        try {
            let file;
            if (req.files) {
                file = req.files.file;

                const result = await uploadFileToSpaces(file);

                return res.status(201).send({
                    message: 'File upload successful',
                    data: result,
                });
            } else {
                return res.status(404).send({
                    message: 'No File Found',
                    data: null,
                });
            }
        } catch (err: any) {
            if (err.response) {
                return res.status(err.response.status).send({
                    message: 'Something went wrong while uploading file to spaces',
                    error: err.response.data,
                });
            } else {
                return res.status(500).send({ message: 'Internal server error', error: JSON.stringify(err) });
            }
        }
    };
}
