import { IBaseCreateRequest, IBaseUpdateRequest } from "./base-type";

export interface SingleUploadModel extends IBaseCreateRequest, IBaseUpdateRequest {
    file?: string;
}

export interface MultipleUploadModel extends IBaseCreateRequest, IBaseUpdateRequest {
    files?: string[];
}

