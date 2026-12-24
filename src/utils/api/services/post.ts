import useCustomQuery from '../../hooks/use-custom-query'
import { httpClient } from '../config/fetch-client'

export function getPosts() {
  return useCustomQuery({
    queryKey: ['POSTS'],
    queryFn: () => httpClient.get('/posts'),
  })
}
