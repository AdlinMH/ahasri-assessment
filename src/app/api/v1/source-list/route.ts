import { NextRequest } from "next/server"

import { NextResponseSuccess } from "@/lib/api-custom"
import { Source } from "@/endpoints/source-list/_types"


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

const readXlsxFile = require("read-excel-file/node")

export async function GET(req: NextRequest) {
  const { rows, errors: _ }: { rows: Source[], errors: any } = await readXlsxFile("public/data-sources/spreadsheet-1.xlsx", { schema, sheet: "Data" })
  return NextResponseSuccess({ data: rows })
}
