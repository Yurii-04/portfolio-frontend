import axios, {AxiosError, AxiosResponse} from 'axios';
import {ApiResult} from '~/types/common.types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {'Content-Type': 'application/json',},
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (
      !originalRequest ||
      error.response?.status !== 401 ||
      (originalRequest as any)._retry
    ) {
      return Promise.reject(error);
    }

    (originalRequest as any)._retry = true;

    try {
      await axios.get('/api/auth/refresh');

      return api(originalRequest);
    } catch (refreshError) {
      window.location.href = '/';
      return Promise.reject(refreshError);
    }
  }
);

async function safeAxios<T>(
  request: () => Promise<AxiosResponse<T>>
): Promise<ApiResult<T>> {
  try {
    const response = await request();
    return {data: response.data, error: null};
  } catch (err) {
    const error = err as AxiosError<{ message: string | string[] }>;

    let message = 'Something went wrong';

    if (error.response?.data) {
      message = Array.isArray(error.response.data.message)
        ? error.response.data.message[0]
        : error.response.data.message || error.message;
    } else if (error.message) {
      message = error.message;
    }

    return {
      data: null,
      error: {
        message,
        status: error.response?.status
      }
    };
  }
}

export {safeAxios, api};