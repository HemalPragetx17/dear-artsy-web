/* eslint-disable import/no-anonymous-default-export */
import { AxiosResponse } from "axios";
import httpService from "./http-service";
import { ApiResponseModel } from "./api";

const endPointBaseURL = `upload`;

// Single upload - accept FormData
const singleUpload = async (formData: FormData): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/single`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

// Multiple upload - accept FormData
const multipleUpload = async (formData: FormData): Promise<AxiosResponse<ApiResponseModel<any>>> =>
    httpService.post<ApiResponseModel<any>>(`${endPointBaseURL}/multiple`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

export default {
    singleUpload,
    multipleUpload,
};
