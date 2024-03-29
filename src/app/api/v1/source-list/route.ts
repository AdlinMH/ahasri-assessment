import { NextRequest } from "next/server"

import { NextResponseSuccess } from "@/lib/api-custom"
import { getXlsxSource } from "@/lib/get-xlsx-source"
import { PeriodQueryParams } from "@/lib/shared-types"

const readXlsxFile = require("read-excel-file/node")

const schema = {
  "Purchase Order Number": {
    prop: "purchase_order_number",
    type: String
  },
  "Budget Code": {
    prop: "budget_code",
    type: String
  },
  "Budget Amount": {
    prop: "budget_amount",
    type: Number
  },
  "Project Name": {
    prop: "project_name",
    type: String
  },
  "Invoice Num": {
    prop: "invoice_num",
    type: String
  },
  "Invoice Date": {
    prop: "invoice_date",
    type: Date
  },
  "Invoice Amount": {
    prop: "invoice_amount",
    type: Number
  },
  "Payment Amount": {
    prop: "payment_amount",
    type: Number
  }
}

export async function GET(request: NextRequest) {
  const period = request.nextUrl.searchParams.get("period") as PeriodQueryParams
  const dateFrom = request.nextUrl.searchParams.get("date-from")
  const dateTo = request.nextUrl.searchParams.get("date-to")
  // const { rows, errors: _ }: { rows: Source[], errors: any } = await readXlsxFile("public/data-sources/spreadsheet-1.xlsx", { schema, sheet: "Data" })
  const data = await getXlsxSource({ period, dateFrom, dateTo })

  return NextResponseSuccess({ data })
}
