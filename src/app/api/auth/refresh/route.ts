import {cookies} from 'next/headers';
import {type NextRequest, NextResponse} from 'next/server';
import {safeFetch} from '~/lib/api';
import {Tokens} from "~/types/auth.types";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get('refreshToken')?.value;

  const redirectUrl = request.nextUrl.searchParams.get('from') || '/';

  if (!refreshToken) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  const res = await safeFetch<Tokens>(
    () => fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-refresh-token': refreshToken,
      }
    })
  );

  if (res.error || !res.data) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  const response = NextResponse.redirect(new URL(redirectUrl, request.url));
  const {accessToken: at, refreshToken: rt} = res.data

  response.cookies.set('accessToken', at, {
    httpOnly: true,
    path: '/'
  });
  response.cookies.set('refreshToken', rt, {
    httpOnly: true,
    path: '/'
  });

  return response;
}