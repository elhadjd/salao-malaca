// api/baseService.ts

import type { ApiResponse } from "./config";
import axiosInstance from "./config";

export class BaseService {
  protected async get<T>(url: string, params?: any): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.get(url, { params });
      return this.formatResponse<T>(response);
    } catch (error: any) {
      return this.formatError<T>(error);
    }
  }

  protected async post<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.post(url, data);
      return this.formatResponse<T>(response);
    } catch (error: any) {
      return this.formatError<T>(error);
    }
  }

  protected async put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.put(url, data);
      return this.formatResponse<T>(response);
    } catch (error: any) {
      return this.formatError<T>(error);
    }
  }

  protected async patch<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.patch(url, data);
      return this.formatResponse<T>(response);
    } catch (error: any) {
      return this.formatError<T>(error);
    }
  }

  protected async delete<T>(url: string): Promise<ApiResponse<T>> {
    try {
      const response = await axiosInstance.delete(url);
      return this.formatResponse<T>(response);
    } catch (error: any) {
      return this.formatError<T>(error);
    }
  }

  private formatResponse<T>(response: any): ApiResponse<T> {
    return {
      data: response.data,
      message: response.data?.message || 'Success',
      success: true,
      statusCode: response.status,
    };
  }

  private formatError<T>(error: any): ApiResponse<T> {
    return {
      data: null as any,
      message: error.response?.data?.message || error.message || 'An error occurred',
      success: false,
      statusCode: error.response?.status || 500,
    };
  }
}

export const BaseServices = new BaseService();
