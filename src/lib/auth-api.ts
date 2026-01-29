import { headers, cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { safeFetch } from './api';
import { ApiResult } from '~/types/common.types';

export async function authorizedFetchServer<T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResult<T>> {
  const cookieStore = await cookies();
  const headerStore = await headers();

  const currentPath = headerStore.get('x-current-path') || '/';

  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join('; ');

  const result = await safeFetch<T>(() =>
    fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Cookie: cookieHeader,
      },
    })
  );

  if (result.error && result.error.status === 401) {
    const refreshUrl = `/api/auth/refresh?from=${encodeURIComponent(currentPath)}`;
    redirect(refreshUrl);
  }

  return result;
}