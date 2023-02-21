import { Response } from 'express';
export abstract class CustomResponse {
    status: number;
    message: string;
    res: Response;
    data: any;
    constructor(status: number, message: string, res: Response, data: any) {
        this.status = status;
        this.message = message;
        this.res = res;
        this.data = data;

        res.send({
            message: message,
            data: data,
        });
    }
}

export class BadGateway extends CustomResponse {
    constructor(res: Response, name: string) {
        super(400, `${name} Failed`, res, null);
    }
}

export class AddSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        if (result.hasOwnProperty('data').hasOwnProperty('data')) {
            super(201, `${name} Added Successfully`, res, result.data.data);
        } else if (result.hasOwnProperty('data')) {
            super(201, `${name} Added Successfully`, res, result.data);
        } else {
            super(201, `${name} Added Successfully`, res, result);
        }
    }
}

// function findNestedObj(entireObj: any, keyToFind: string) {
//     let foundObj = entireObj;
//     JSON.stringify(entireObj, (_, nestedValue) => {
//         if (nestedValue !== null && nestedValue !== undefined && nestedValue[keyToFind]) {
//             foundObj = nestedValue;
//         }
//         return nestedValue;
//     });
//     return foundObj;
// }

// export class FetchSuccess extends CustomResponse {
//     constructor(res: Response, name: string, result: any) {
//         if (
//             result !== null &&
//             result !== undefined &&
//             result.data != null &&
//             result.data != undefined &&
//             result.data.data === null
//         ) {
//             super(200, `${name} Fetched Successfully`, res, result.data.data);
//         } else if (
//             result !== null &&
//             result !== undefined &&
//             result.data != null &&
//             result.data != undefined &&
//             result.data.data !== undefined &&
//             result.data.data
//         ) {
//             super(200, `${name} Fetched Successfully`, res, result.data.data);
//         } else if (result !== null && result !== undefined && result.data != undefined && result.data === null) {
//             super(200, `${name} Fetched Successfully`, res, result.data);
//         } else if (result !== null && result !== undefined && result.data != undefined && result.data) {
//             super(200, `${name} Fetched Successfully`, res, result.data);
//         } else {
//             super(200, `${name} Fetched Successfully`, res, result);
//         }
//     }
// }

export class FetchSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        if (result !== null && result !== undefined) {
            if (result.data != null && result.data != undefined && result.data.data !== undefined) {
                if (result.data.data) {
                    super(200, `${name} Fetched Successfully`, res, result.data.data);
                } else if (result.data.data == null) {
                    super(200, `${name} Fetched Successfully`, res, result.data.data);
                }
            } else if (result.data === null) {
                super(200, `${name} Fetched Successfully`, res, result.data);
            } else {
                super(200, `${name} Fetched Successfully`, res, result);
            }
        } else {
            super(200, `${name} Fetched Successfully`, res, result);
        }
    }
}

export class DeleteSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        if (result.hasOwnProperty('data').hasOwnProperty('data')) {
            super(200, `${name} Deleted Successfully`, res, result.data.data);
        } else if (result.hasOwnProperty('data')) {
            super(200, `${name} Deleted Successfully`, res, result.data);
        } else {
            super(200, `${name} Deleted Successfully`, res, result);
        }
    }
}

export class CreateSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        if (result.hasOwnProperty('data').hasOwnProperty('data')) {
            super(201, `${name} Created Successfully`, res, result.data.data);
        } else if (result.hasOwnProperty('data')) {
            super(201, `${name} Created Successfully`, res, result.data);
        } else {
            super(201, `${name} Created Successfully`, res, result);
        }
    }
}

export class UpdateSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        if (result.hasOwnProperty('data').hasOwnProperty('data')) {
            super(201, `${name} Updated Successfully`, res, result.data.data);
        } else if (result.hasOwnProperty('data')) {
            super(201, `${name} Updated Successfully`, res, result.data);
        } else {
            super(201, `${name} Updated Successfully`, res, result);
        }
    }
}

export class VerifySuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        if (result.hasOwnProperty('data').hasOwnProperty('data')) {
            super(201, `${name} Verified Successfully`, res, result.data.data);
        } else if (result.hasOwnProperty('data')) {
            super(201, `${name} Verified Successfully`, res, result.data);
        } else {
            super(201, `${name} Verified Successfully`, res, result);
        }
    }
}

export class FeaturedSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        super(201, `${name} Added to Featured Successfully`, res, result);
    }
}

export class UploadSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        super(201, `${name} Upload Successful`, res, result);
    }
}

export class FoundSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        super(201, `${name} FOUND`, res, result);
    }
}

export class UniversalSuccess extends CustomResponse {
    constructor(res: Response, name: string, result: any) {
        super(200, `${name} Successfully`, res, result);
    }
}
