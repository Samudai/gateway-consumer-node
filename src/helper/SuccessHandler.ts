export abstract class Success {
    status: number;
    message: string;
    data: any;
    constructor(status: number, message: string, data: any) {
        this.status = status;
        this.message = message;
        this.data = data;
    }
}

export class BadGateway extends Success {
    constructor(name: string) {
        super(400, `${name} Failed`, null);
    }
}

export class AddSuccess extends Success {
    constructor(result: any, name: string) {
        if (result.data.data) {
            super(201, `${name} Added Successfully`, result.data.data);
        } else if (result.data) {
            super(201, `${name} Added Successfully`, result.data);
        } else {
            super(201, `${name} Added Successfully`, result);
        }
    }
}

export class FetchSuccess extends Success {
    constructor(result: any, name: string) {
        if (result.data.data) {
            super(200, `${name} Fetched Successfully`, result.data.data);
        } else if (result.data) {
            super(200, `${name} Fetched Successfully`, result.data);
        } else {
            super(200, `${name} Fetched Successfully`, result);
        }
    }
}

export class DeleteSuccess extends Success {
    constructor(result: any, name: string) {
        if (result.data.data) {
            super(200, `${name} Deleted Successfully`, result.data.data);
        } else if (result.data) {
            super(200, `${name} Deleted Successfully`, result.data);
        } else {
            super(200, `${name} Deleted Successfully`, result);
        }
    }
}

export class CreateSuccess extends Success {
    constructor(result: any, name: string) {
        if (result.data.data) {
            super(201, `${name} Created Successfully`, result.data.data);
        } else if (result.data) {
            super(201, `${name} Created Successfully`, result.data);
        } else {
            super(201, `${name} Created Successfully`, result);
        }
    }
}

export class UpdateSuccess extends Success {
    constructor(result: any, name: string) {
        if (result.data.data) {
            super(201, `${name} Updated Successfully`, result.data.data);
        } else if (result.data) {
            super(201, `${name} Updated Successfully`, result.data);
        } else {
            super(201, `${name} Updated Successfully`, result);
        }
    }
}

export class VerifySuccess extends Success {
    constructor(result: any, name: string) {
        if (result.data.data) {
            super(201, `${name} Verified Successfully`, result.data.data);
        } else if (result.data) {
            super(201, `${name} Verified Successfully`, result.data);
        } else {
            super(201, `${name} Verified Successfully`, result);
        }
    }
}

export class FeaturedSuccess extends Success {
    constructor(result: any, name: string) {
        super(201, `${name} Added to Featured Successfully`, result);
    }
}

export class FoundSuccess extends Success {
    constructor(result: any, name: string) {
        super(201, `${name} FOUND`, result);
    }
}

export class UniversalSuccess extends Success {
    constructor(result: any, name: string) {
        super(200, `${name} Successfully`, result);
    }
}
