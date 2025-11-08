
export enum QuestionFormatType {
  OnlyText = 1,
  TextWithImage = 2,
  OnlyImage = 3
}

export enum QuestionSourceType {
  Internal = 1,
  User = 2
}

// Request DTOs
export interface CreateQuestionPoolItemDto {
  optionText?: string | null;
  imageUrl?: string | null;
  order: number;
}

export interface CreateQuestionPoolCommand {
  question?: string | null;
  categoryId: number;
  sourceType: QuestionSourceType;
  formatType: QuestionFormatType;
  friendlyUrl?: string | null;
  items?: CreateQuestionPoolItemDto[] | null;
}

// Response DTOs
export interface QuestionPoolItemResponseDto {
  id: number;
  optionText?: string | null;
  imageUrl?: string | null;
  order: number;
}

export interface QuestionPoolResponseDto {
  id: number;
  question?: string | null;
  categoryTitle?: string | null;
  sourceType: QuestionSourceType;
  friendUrl?: string | null;
  items?: QuestionPoolItemResponseDto[] | null;
}

export interface QuestionPoolCategoriesResponseDto {
  id: number;
  name?: string | null;
}