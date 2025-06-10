import axios, { AxiosInstance, AxiosRequestConfig } from "axios";
import { IGet, IPost, IUpdate, IError } from "./api.interface";
import { apiError } from "@lang";

const baseURL = import.meta.env.VITE_API_BASE_URL;
const timeout = parseInt(import.meta.env.VITE_API_TIMEOUT);

class ApiInstance {
  private instance: AxiosInstance;
  private isAuthRequired: boolean = true;

  constructor() {
    this.instance = axios.create({
      baseURL,
      timeout,
    });

    this.instance.interceptors.request.use(
      (config) => {
        if (this.isAuthRequired) {
          const accessToken = localStorage.getItem("accessToken");
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.instance.interceptors.response.use(
      (response) => {
        return response;
      },
      /**
       * in this block we categorize error responses
       * 1. if network connection is lost, checked by undefined status
       * 2. if token is expired checked by 401 status
       * 3. for other possible errors
       */
      async (error) => {
        const { config, response, name, status, message } = error;
        if (!status) {
          const customError: IError = {
            name,
            status,
            message,
            response,
            errorDescription:
              apiError.networkConnectionError_errMessage.replace(
                "***",
                message
              ),
          };
          return Promise.reject(customError);
        } else if (response && response.status === 401 && !config._retry) {
          config._retry = true;
          try {
            const refreshToken = localStorage.getItem("refreshToken");
            const newToken = await this.refreshAccessToken(refreshToken);
            config.headers["Authorization"] = `Bearer ${newToken}`;
            return this.instance(config);
          } catch (error) {
            console.error(
              "refresh token error",
              response.data.message.errorDescription
            );
          }
          const customError: IError = {
            name,
            status,
            message,
            response,
            errorDescription:
              response.data.message.errorDescription ||
              response.data.message.error_description,
          };
          return Promise.reject(customError);
        } else {
          const customError: IError = {
            name,
            status,
            message,
            response,
            errorDescription:
              response.data.message.errorDescription ||
              response.data.message.error_description,
          };
          return Promise.reject(customError);
        }
      }
    );
  }

  private async refreshAccessToken(
    refreshToken: string | null
  ): Promise<string> {
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }
    const response = await this.instance.post(
      `/pod/authentication/refresh-token`,
      { refreshToken }
    );
    const { access_token, refresh_token } = response.data;
    this.setTokens(access_token, refresh_token);
    return response.data.access_token;
  }

  public setTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
  }

  public hasToken() {
    const accessToken = localStorage.getItem("accessToken");
    return !!accessToken;
  }

  Get = ({ url, isAuthRequired = true, headers = {} }: IGet) => {
    this.isAuthRequired = isAuthRequired;
    const config: AxiosRequestConfig = { url, headers };
    return this.instance.get(url!, config);
  };

  Post = ({ url, data, isAuthRequired = true, headers = {} }: IPost) => {
    this.isAuthRequired = isAuthRequired;
    const config: AxiosRequestConfig = { headers };
    return this.instance.post(url!, data, config);
  };

  Patch = ({ url, data, headers = {} }: IUpdate) => {
    const config: AxiosRequestConfig = { headers };
    return this.instance.patch(url!, data, config);
  };

  Put = ({ url, data, headers = {} }: IUpdate) => {
    const config: AxiosRequestConfig = { headers };
    return this.instance.put(url!, data, config);
  };

  Delete = ({ url, data, headers = {} }: IUpdate) => {
    const config: AxiosRequestConfig = { headers, data };
    return this.instance.delete(url!, config);
  };
}

export const Api = new ApiInstance();
