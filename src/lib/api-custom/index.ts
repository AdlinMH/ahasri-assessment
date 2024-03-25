import { AxiosResponse, AxiosError } from "axios"

import { ApiRequest, ApiResponse } from "./_types"
import { getCustomAxios } from "../axios"

// Exporting...
export * from "./_types"

export const serverSideApi = getCustomAxios("api/")

export const callEndpoint = async <Req, Res, ResValidation = any>({
  baseApi = serverSideApi,
  url,
  method,
  data: _dataReq,
  params,
  timeout,
  headers,
  signal,
  callback,
}: ApiRequest<Req, Res>) => {
  return baseApi<ApiResponse<Res, ResValidation>>(
    url,
    {
      method,
      data: _dataReq,
      params,
      headers: {
        ...headers,
      },
      timeout,
      signal,
    },
  )
    .then((response: AxiosResponse<ApiResponse<Res, ResValidation>>) => {
      const { data } = response || {}
      if (callback) callback(data)
      return data
    })
    .catch((responseError: AxiosError<ApiResponse<any>>) => {
      // if (responseError?.response?.status === 401 || responseError.status === 401) {
      //   store.dispatch(resetAuth())
      // }

      if (responseError?.response) {
        const { status, statusText } = responseError?.response || {}
        const { data, msg, error } = responseError?.response?.data || {}
        const errorData: ApiResponse<Res> = {
          success: false, data, msg, error, status, status_text: statusText,
        }
        if (callback) callback(errorData)
        return errorData
      } else {
        const errorData: ApiResponse<Res> = {
          data: null,
          success: false,
          msg: `Error Occured${(responseError.message ? `, ${responseError.message}` : "")}`,
          error: responseError,
        }
        if (callback) callback(errorData)
        return errorData
      }
    })
}
