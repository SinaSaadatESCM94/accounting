import { AxiosRequestConfig, AxiosError } from "axios";

export interface IGet extends Pick<AxiosRequestConfig, "url" | "headers"> {
  isAuthRequired?: boolean;
}

export interface IPost
  extends Pick<AxiosRequestConfig, "url" | "data" | "headers"> {
  isAuthRequired?: boolean;
}

export interface IUpdate
  extends Pick<AxiosRequestConfig, "url" | "data" | "headers"> {}

export interface IErrorResponse {
  data: {
    code: number;
    message: {
      error: string;
      errorDescription: string;
    };
  };
}
export interface IError
  extends Pick<AxiosError, "status" | "message" | "name"> {
  response: IErrorResponse;
  errorDescription: string;
}

export interface IMetaDataList {
  page: number;
  perPage: number;
  sortBy?: string;
  totalCount: number;
}
