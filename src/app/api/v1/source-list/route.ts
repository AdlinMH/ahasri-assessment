import { NextResponse } from "next/server"

import { ApiResponse } from "@/lib/api-custom"
import { GET_SourceListRes } from "@/api/source-list"

var xlsxParser = require("simple-excel-to-json-noprototype")

export async function GET(req: Request) {
  const doc = xlsxParser.parseXls2Json("public/data-sources/spreadsheet-1.xlsx")
  const data: ApiResponse<GET_SourceListRes> = {
    "success": true,
    "error": "string",
    "msg": "string",
    "data": doc[0], // the data of the first sheet
  }

  return NextResponse.json(data)
}
