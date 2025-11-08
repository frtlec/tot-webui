import axios from "axios";
import type { CreateQuestionPoolCommand, QuestionPoolResponseDto, QuestionPoolCategoriesResponseDto } from "@/services/dtos/totapidtos";
import type { ApiResponse } from "@/utils/apiClientWrapper";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" }
});

// Generic error handling
const handleApiError = <T>(error: any): ApiResponse<T> => {
  if (error.response?.data) {
    const data = error.response.data as ApiResponse<T> | { detail?: string; title?: string };
    if ("success" in data) return { ...data, data: data.data ?? undefined };
    return { success: false, message: data.detail ?? data.title, errors: [], data: undefined };
  }
  return { success: false, message: error.message, errors: [], data: undefined };
};

export const totApiClient = {
  // GET /api/Question/GetAll
  getAllQuestions: async (): Promise<ApiResponse<QuestionPoolResponseDto[]>> => {
    try {
      const res = await apiClient.get<ApiResponse<QuestionPoolResponseDto[]>>("/api/Question/GetAll");
      return res.data;
    } catch (e) {
      return handleApiError<QuestionPoolResponseDto[]>(e);
    }
  },

  // POST /api/Question/Create
  createQuestion: async (data: CreateQuestionPoolCommand): Promise<ApiResponse<QuestionPoolResponseDto>> => {
    try {
      const res = await apiClient.post<ApiResponse<QuestionPoolResponseDto>>("/api/Question/Create", data);
      return res.data;
    } catch (e) {
      return handleApiError<QuestionPoolResponseDto>(e);
    }
  },

  // GET /api/QuestionCategory/GetAllActive
  getAllActiveCategories: async (): Promise<ApiResponse<QuestionPoolCategoriesResponseDto[]>> => {
    try {
      const res = await apiClient.get<ApiResponse<QuestionPoolCategoriesResponseDto[]>>("/api/QuestionCategory/GetAllActive");
      return res.data;
    } catch (e) {
      return handleApiError<QuestionPoolCategoriesResponseDto[]>(e);
    }
  }
};
