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
        if (err.hasOwnProperty('response')) {
            super(err.response.status, message, err.response.data);
        } else if (err.hasOwnProperty('message') && err.message == 'Invalid HMAC SHA256') {
            super(401, 'Unauthorised! Please login to App', JSON.stringify(err));
        } else {
            super(500, `Internal Server Error`, JSON.stringify(err));
        }
    }
}

export default ErrorException;
