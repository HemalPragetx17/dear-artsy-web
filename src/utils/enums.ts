export enum HttpStatusCode {
    ConflictError = 409,
    InternalServerError = 500,
    Success = 200,
    Error = 201,
    UserNotFound = 204,
    BadRequest = 400,
    Unauthorized = 401,
    Forbidden = 403,
    NotFound = 404,
}

export enum Digits {
    Zero = 0,
    One = 1,
    Two = 2,
    Three = 3,
    Four = 4,
    Five = 5,
    Six = 6,
    Seven = 7,
    Eight = 8,
    Nine = 9,
    Ten = 10,
    Fifteen = 15,
    Hundred = 100,
    Thousand = 1000,
    TenThousand = 10000,
}

export enum PageActions {
    OrderDetailChange,
    PageChange,
    RowsPerPageChange,
    PageActions,
}

export enum UserStatus {
    Active = 'active',
    InActive = 'inactive',
}