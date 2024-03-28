import { useApiQuery } from "@/lib/api-custom/hooks"

import { GET_SourceListReq, GET_SourceListRes } from "./_types"

export * from "./_types"

// [GET]: v1/source-list
export function useGetSourceListQuery(params?: GET_SourceListReq) {
  const result = useApiQuery<GET_SourceListRes, GET_SourceListReq>("GET", "v1/source-list", { params: params || {} }, {})
  return result
}
