import {ApiResult} from "~/types/common.types";

interface BackendError {
  message: string | string[];
  error?: string;
  statusCode?: number;
}

function isBackendError(val: unknown): val is BackendError {
  return typeof val === 'object' && val !== null && 'message' in val;
}

export async function safeFetch<T>(
  request: () => Promise<Response>
): Promise<ApiResult<T>> {
  try {
    const res = await request();

    if (res.ok) {
      const data = (await res.json()) as T;
      return {data, error: null};
    }

    const errorBody: unknown = await res.json().catch(() => null);

    let errorMessage = res.statusText;

    if (isBackendError(errorBody)) {
      errorMessage = Array.isArray(errorBody.message)
        ? errorBody.message[0]
        : errorBody.message;
    }

    return {
      data: null,
      error: {
        message: errorMessage,
        status: res.status
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network Error';
    return {data: null, error: {message, status: undefined}};
  }
}