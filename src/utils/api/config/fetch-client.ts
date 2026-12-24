import { BASE_URL } from '../../constants/global'
import { tokenStorage } from '../../funcs/token-storage'
import { ApiError } from '../../types/DTO/http-errors.type'
import { errorHandler, networkErrorStrategy } from '../http-error-strategies'

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: any
}

class HttpClient {
  private baseURL: string
  private apiKey?: string

  constructor(baseURL: string, apiKey?: string) {
    this.baseURL = baseURL.replace(/\/+$/, '')
    this.apiKey = apiKey?.trim() || undefined
  }

  private async request<T = any>(path: string, options: RequestOptions = {}): Promise<T> {
    if (__DEV__ && !this.baseURL) {
      console.warn('EXPO_PUBLIC_API_URL is missing in .env')
    }

    const method = (options.method ?? 'GET').toUpperCase()
    const safePath = path.startsWith('/') ? path : `/${path}`
    const url = `${this.baseURL}${safePath}`

    const token = await tokenStorage.get()

    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(this.apiKey ? { 'x-api-key': this.apiKey } : {}),
      ...(options.headers as Record<string, string>),
    }

    const config: RequestInit = {
      ...options,
      method,
      headers,
    }

    if (
      method !== 'GET' &&
      method !== 'HEAD' &&
      options.body !== undefined &&
      options.body !== null
    ) {
      if (
        options.body instanceof FormData ||
        options.body instanceof URLSearchParams ||
        typeof options.body === 'string'
      ) {
        config.body = options.body
      } else if (typeof options.body === 'object') {
        config.body = JSON.stringify(options.body)
        headers['Content-Type'] = 'application/json'
      }
    }

    let response: Response
    try {
      response = await fetch(url, config)
    } catch (error) {
      networkErrorStrategy()
    }

    if (__DEV__) {
      console.log(`[HTTP] ${method} ${url} -> ${response.status} (token: ${token ? 'Yes' : 'No'})`)
    }

    if (response.status === 204 || response.status === 304) {
      return null as T
    }

    const rawText = await response.text().catch(() => '')
    const contentType = response.headers.get('content-type') || ''
    let data: any

    if (contentType.includes('application/json') && rawText) {
      try {
        data = JSON.parse(rawText)
      } catch {
        data = { message: rawText }
      }
    } else if (rawText) {
      data = { message: rawText }
    } else {
      data = response.ok ? null : { message: response.statusText || 'Empty Response' }
    }

    if (!response.ok) {
      if (response.status === 401 && token) {
        await tokenStorage.clear()
      }

      this.handleError({ status: response.status, data })
    }

    return data as T
  }

  private handleError(errorResponse: { status: number; data: any }): never {
    const statusCode = errorResponse.status
    const errorData: ApiError = errorResponse.data

    if (errorHandler[statusCode]) {
      errorHandler[statusCode](errorData)
    }

    networkErrorStrategy()
  }

  get<T = any>(path: string, options?: Omit<RequestOptions, 'body'>): Promise<T> {
    return this.request<T>(path, { ...options, method: 'GET' })
  }

  post<T = any>(path: string, body: any, options?: Omit<RequestOptions, 'body'>): Promise<T> {
    return this.request<T>(path, { ...options, method: 'POST', body })
  }

  put<T = any>(path: string, body: any, options?: Omit<RequestOptions, 'body'>): Promise<T> {
    return this.request<T>(path, { ...options, method: 'PUT', body })
  }

  patch<T = any>(path: string, body: any, options?: Omit<RequestOptions, 'body'>): Promise<T> {
    return this.request<T>(path, { ...options, method: 'PATCH', body })
  }

  delete<T = any>(path: string, options?: Omit<RequestOptions, 'body'>): Promise<T> {
    return this.request<T>(path, { ...options, method: 'DELETE' })
  }
}

export const httpClient = new HttpClient(BASE_URL ?? '', process.env.EXPO_PUBLIC_X_API_KEY)
