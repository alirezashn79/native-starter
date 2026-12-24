import {
  ApiError,
  BadRequestError,
  NetworkError,
  NotFoundError,
  UnauthorizedError,
  UnhandledException,
  ValidationError,
} from '../types/DTO/http-errors.type'

export type ApiErrorHandler = (errorData: ApiError) => never

const normalizeErrorData = (errorData?: ApiError): ApiError =>
  errorData && typeof errorData === 'object' ? errorData : ({} as ApiError)

const badRequestErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
  } as BadRequestError
}

const validationErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
  } as ValidationError
}

const notFoundErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
    detail: 'سرویس مورد نظر یافت نشد',
  } as NotFoundError
}

const unauthorizedErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
    detail: 'برای دسترسی به این قسمت ابتدا ثبت نام کنید',
  } as UnauthorizedError
}

const forbiddenErrorStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
    detail: 'شما اجازه دسترسی به این بخش را ندارید',
  } as UnauthorizedError
}

const unhandledExceptionStrategy: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
    detail: 'خطای سرور',
  } as UnhandledException
}

const conflictError: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
    detail: 'برای ارسال درخواست مجدد باید صبر کنید',
  }
}

const tooManyRequestsError: ApiErrorHandler = (errorData) => {
  throw {
    ...normalizeErrorData(errorData),
    detail: 'تعداد درخواست‌ها بیش از حد مجاز است، کمی بعد تلاش کنید',
  }
}

export function networkErrorStrategy(): never {
  throw { detail: 'خطای شبکه' } as NetworkError
}

export const errorHandler: Record<number, ApiErrorHandler> = {
  400: (errorData) =>
    (errorData?.errors ? validationErrorStrategy : badRequestErrorStrategy)(errorData),
  401: unauthorizedErrorStrategy,
  403: forbiddenErrorStrategy,
  404: notFoundErrorStrategy,
  409: conflictError,
  422: (errorData) =>
    (errorData?.errors ? validationErrorStrategy : badRequestErrorStrategy)(errorData),
  429: tooManyRequestsError,
  500: unhandledExceptionStrategy,
}
