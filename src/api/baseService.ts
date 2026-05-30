// api/baseService.ts
import type { AxiosError, AxiosResponse } from "axios";
import type { ApiResponse } from "./config";
import axiosInstance from "./config";

type RequestParams = Record<string, unknown>;
type ErrorResponseData = {
  message?: string;
};

const hasMessage = (data: unknown): data is ErrorResponseData =>
  typeof data === 'object' && data !== null && 'message' in data;

const isAxiosError = (error: unknown): error is AxiosError<ErrorResponseData> =>
  typeof error === 'object' && error !== null && 'isAxiosError' in error;

export class BaseService {
  protected async get<T>(url: string, params?: RequestParams): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.get(url, { params });
      return this.formatResponse<T>(response);
    } catch (error: unknown) {
      return this.formatError<T>(error);
    }
  }

  protected async post<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.post(url, data);
      return this.formatResponse<T>(response);
    } catch (error: unknown) {
      return this.formatError<T>(error);
    }
  }

  protected async put<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.put(url, data);
      return this.formatResponse<T>(response);
    } catch (error: unknown) {
      return this.formatError<T>(error);
    }
  }

  protected async patch<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.patch(url, data);
      return this.formatResponse<T>(response);
    } catch (error: unknown) {
      return this.formatError<T>(error);
    }
  }

  protected async delete<T>(url: string): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.delete(url);
      return this.formatResponse<T>(response);
    } catch (error: unknown) {
      return this.formatError<T>(error);
    }
  }

  private formatResponse<T>(response: AxiosResponse<T>): ApiResponse<T> {
    return {
      data: response.data,
      message: hasMessage(response.data) ? response.data.message || 'Success' : 'Success',
      success: true,
      statusCode: response.status,
    };
  }

  private formatError<T>(error: unknown): ApiResponse<T> {
    const response = isAxiosError(error) ? error.response : undefined;
    const errorMessage = response && hasMessage(response.data)
      ? response.data.message
      : error instanceof Error
        ? error.message
        : 'An error occurred';

    return {
      data: null as T,
      message: errorMessage || 'An error occurred',
      success: false,
      statusCode: response?.status || 500,
    };
  }
}

export const BaseServices = new BaseService();
