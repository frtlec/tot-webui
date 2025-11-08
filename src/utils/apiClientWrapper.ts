// services/apiClientWrapper.ts
import axios, { type AxiosResponse } from "axios";

export interface ApiResponse<T> {
  success: boolean;
  message?: string | null;
  data?: T;
  errors?: string[] | null;
}

export interface ProblemDetails {
  type?: string | null;
  title?: string | null;
  status?: number | null;
  detail?: string | null;
  instance?: string | null;
}
export const ApiResponse = {
  ok: <T>(data: T, message?: string): ApiResponse<T> => ({
    success: true,
    message: message ?? "İşlem başarıyla tamamlandı.",
    data
  }),

  fail: <T>(message: string, errors?: string[]): ApiResponse<T> => ({
    success: false,
    message,
    errors,
    data: undefined
  }),

  notFound: <T>(message?: string): ApiResponse<T> => ({
    success: false,
    message: message ?? "Kayıt bulunamadı.",
    data: undefined
  })
};

export const handleApiResponse = <T>(response: AxiosResponse<ApiResponse<T>>): ApiResponse<T> => {
  const res = response.data;
  return {
    success: res.success,
    message: res.message ?? null,
    data: res.data,
    errors: res.errors ?? null
  };
};

export const handleApiError = <T>(error: any): ApiResponse<T> => {
  if (error.response?.data) {
    const data = error.response.data as ApiResponse<T> | ProblemDetails;
    if ("success" in data) {
      return { ...data, data: data.data ?? undefined };
    }
    return { success: false, message: data.detail ?? data.title, errors: [], data: undefined };
  }
  return { success: false, message: error.message, errors: [], data: undefined };
};