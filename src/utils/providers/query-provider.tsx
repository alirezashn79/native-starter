import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { useState, type PropsWithChildren } from 'react'

const ReactQueryProvider = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error, query) => {
            console.error('[Query Error]', query.queryKey, error)
          },
        }),

        mutationCache: new MutationCache({
          onError: (error) => {
            console.error('[Mutation Error]', error)
          },
        }),

        defaultOptions: {
          queries: {
            retry: false,
            throwOnError: false,
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 15,
            refetchOnWindowFocus: false,
          },

          mutations: {
            retry: false,
          },
        },
      }),
  )

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

export default ReactQueryProvider
