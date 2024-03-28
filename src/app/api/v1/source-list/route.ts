import { NextResponseSuccess } from "@/lib/api-custom"

const xlsxParser = require("simple-excel-to-json-noprototype")

export async function GET(_req: Request) {
  const doc = xlsxParser.parseXls2Json("public/data-sources/spreadsheet-1.xlsx")
  return NextResponseSuccess({ data: doc[0] })
}
