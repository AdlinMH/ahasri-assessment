import { useApiQuery } from "@/lib/api-custom/hooks"

import { GET_SourceListReq, GET_SourceListRes } from "./types"

export * from "./types"

// [GET]: v1/source-list
export function useGetSourceListQuery(params?: GET_SourceListReq | null) {
  const result = useApiQuery<GET_SourceListRes, GET_SourceListReq>("GET", "v1/source-list", { params: params || {} }, { gcTime: 10 * 60 * 1000 /* (10 minutes) */, staleTime: 10 * 60 * 1000 /* (10 minutes) */, refetchInterval: 10 * 1000 /* (10 seconds) */, refetchOnWindowFocus: true  })
  return result
}
