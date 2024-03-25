import { NextResponse } from "next/server"

import { ApiResponse } from "@/lib/api-custom"
import { GET_SourceListRes } from "@/api/source-list"

import { dummyItem } from "../dummy-data"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const offset = searchParams.get("offset") || undefined
  const limit = searchParams.get("limit")
  const promise = new Promise((resolve) => {
    const data: ApiResponse<GET_SourceListRes> = {
      "success": true,
      "error": "string",
      "msg": "string",
      "data": dummyItem,
      "pagination": {
        "offset": Number(offset),
        "limit": Number(limit)
      }
    }
    setTimeout(() => { resolve(data) }, 1000)
  })

  const res = await promise

  return NextResponse.json(res)
}
