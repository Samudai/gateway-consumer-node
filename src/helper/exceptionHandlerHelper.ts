export abstract class HttpException extends Error {
    status: number;
    message: string;
    error: any;
    constructor(status: number, message: string, error: any) {
        super(message);
        this.status = status;
        this.message = message;
        this.error = error;
    }
}

class ErrorException extends HttpException {
    constructor(err: any, message: string) {
        if (err.response) {
            super(err.response.status, message, err.response.data);
        } else {
            super(500, `INTERNAL SERVER ERROR`, JSON.stringify(err));
        }
    }
}

export default ErrorException;
