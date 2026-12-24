import {
  useMutation,
  type MutationFunction,
  type UseMutationOptions,
  type UseMutationResult,
} from '@tanstack/react-query'
import { ApiError } from '../types/DTO/http-errors.type'

interface UseCustomMutationOptions<
  TData,
  TVariables,
  TError = any,
  TContext = unknown,
> extends Omit<UseMutationOptions<TData, TError, TVariables, TContext>, 'mutationFn'> {
  mutationFn: MutationFunction<TData, TVariables>
}

const formatValidationErrors = (errors: Record<string, string[]>): string => {
  return Object.values(errors).flat().filter(Boolean).join('\n')
}

const getApiErrorMessage = (error: ApiError): string => {
  switch (error.type) {
    case 'ValidationError': {
      if (error.errors && Object.keys(error.errors).length > 0) {
        return formatValidationErrors(error.errors)
      }

      return error.detail || error.message
    }

    case 'NetworkError':
      return error.message || 'ارتباط با سرور برقرار نشد.'

    case 'Unauthorized':
      return error.detail || 'برای ادامه باید وارد حساب کاربری شوید.'

    case 'NotFound':
      return error.detail || 'مورد درخواستی پیدا نشد.'

    case 'BadRequest':
    case 'UnhandledException':
      return error.detail || error.message

    default:
      return 'خطای غیرمنتظره‌ای رخ داد.'
  }
}

const isApiError = (error: unknown): error is ApiError => {
  return (
    typeof error === 'object' && error !== null && 'type' in error && typeof error.type === 'string'
  )
}

function useCustomMutation<TData, TVariables, TError = ApiError, TContext = unknown>({
  mutationFn,
  onError,
  ...options
}: UseCustomMutationOptions<TData, TVariables, TError, TContext>): UseMutationResult<
  TData,
  TError,
  TVariables,
  TContext
> {
  return useMutation({
    mutationFn,
    ...options,

    onError: (error, variables, onMutateResult, context) => {
      const description = isApiError(error)
        ? getApiErrorMessage(error)
        : 'خطای غیرمنتظره‌ای رخ داد.'

      // toastManager.add({
      //     type: 'error',
      //     title: 'خطا',
      //     description,
      // });

      onError?.(error, variables, onMutateResult, context)
    },
  })
}

export default useCustomMutation
