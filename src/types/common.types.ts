export interface PaginatedResponse<T> {
  data: T[],
  meta: {
    page: number,
    take: number,
    itemsCount: number,
    pageCount: number
  }
}

export type ApiResult<T> =
  | { data: T; error: null }
  | { data: null; error: ApiError };

type ApiError = {
  message: string;
  status?: number;
};

export interface PaginateParams {
  page?: number;
  take?: number;
  orderBy?: string;
  order?: string;
}