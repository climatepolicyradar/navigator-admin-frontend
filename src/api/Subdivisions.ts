import { AxiosError } from 'axios'

import API from '@/api'
import { ISubdivision, IError } from '@/interfaces'
import { setToken } from '@/api/Auth'

export async function getSubdivisions() {
  setToken(API)

  const response = await API.get<ISubdivision[]>('/v1/subdivisions')
    .then((response) => {
      return response.data
    })
    .catch((error: AxiosError<{ detail: string }>) => {
      const e: IError = {
        status: error.response?.status || 500,
        detail: error.response?.data?.detail || 'Unknown error',
        message: error.message,
      }
      throw e
    })

  return { response }
}
