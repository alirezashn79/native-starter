import {
  useQuery,
  type QueryFunction,
  type QueryKey,
  type UseQueryOptions,
  type UseQueryResult,
} from '@tanstack/react-query'
import { ApiError } from '../types/DTO/http-errors.type'

type UseCustomQueryOptions<
  TQueryFnData,
  TError = ApiError,
  TQueryKey extends QueryKey = QueryKey,
> = Omit<UseQueryOptions<TQueryFnData, TError, TQueryFnData, TQueryKey>, 'queryKey' | 'queryFn'> & {
  queryKey: TQueryKey
  queryFn: QueryFunction<TQueryFnData, TQueryKey>
}

function useCustomQuery<TQueryFnData, TError = ApiError, TQueryKey extends QueryKey = QueryKey>({
  queryKey,
  queryFn,
  ...options
}: UseCustomQueryOptions<TQueryFnData, TError, TQueryKey>): UseQueryResult<TQueryFnData, TError> {
  return useQuery({
    queryKey,
    queryFn,
    ...options,
  })
}

export default useCustomQuery
