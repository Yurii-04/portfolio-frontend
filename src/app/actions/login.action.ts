'use server'

import { cookies } from 'next/headers'
import { LoginFormSchema } from "~/schema/login-form.schema"
import { ApiResult } from "~/types/common.types"
import {Tokens} from "~/types/auth.types";

export async function loginAction(data: LoginFormSchema): Promise<ApiResult<boolean>> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return {
        data: null,
        error: {
          message: errorData.message || 'Login failed',
          status: res.status
        }
      }
    }

    const tokens: Tokens = await res.json()

    const cookieStore = await cookies()

    cookieStore.set('accessToken', tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 15, // 15m
    })

    cookieStore.set('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 15, // 15d
    })

    return { data: true, error: null }

  } catch (error) {
    return {
      data: null,
      error: { message: 'Network error', status: 500 }
    }
  }
}