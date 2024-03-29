import { startOfMonth, endOfMonth, startOfYear, endOfYear, parse } from "date-fns"

import { Source } from "@/endpoints/source-list/_types"

import { SourceFilterBy } from "./shared-types"
import { dateFnsFormatStr } from "./shared-constants"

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

export async function getXlsxSource(filterBy: SourceFilterBy) {
  const filePath = "public/data-sources/spreadsheet-1.xlsx"
  const { rows, errors }: { rows: Source[], errors: any } = await readXlsxFile(filePath, { schema, sheet: "Data" })

  let parsedDateFrom: Date | null = null
  let parsedDateTo: Date | null = null

  switch (filterBy.period) {
    case undefined:
    case "this-month":
      parsedDateFrom = startOfMonth(new Date())
      parsedDateTo = endOfMonth(new Date())
      break
    case "this-year":
      parsedDateFrom = startOfYear(new Date())
      parsedDateTo = endOfYear(new Date())
      break
    case "custom-date":
      parsedDateFrom = filterBy.dateFrom ? parse(filterBy.dateFrom, dateFnsFormatStr, new Date()) : startOfMonth(new Date())
      parsedDateTo = filterBy.dateTo ? parse(filterBy.dateTo, dateFnsFormatStr, new Date()) : endOfMonth(new Date())
      break
    default:
      break
  }

  if (parsedDateFrom && parsedDateTo) {
    const newRows = rows.filter((row) => {
      // Check if parsedDateFrom and parsedDateTo is not null before using it
      if (parsedDateFrom !== null && parsedDateTo !== null ) {
        return row.invoice_date >= parsedDateFrom && row.invoice_date <= parsedDateTo
      }
      // Return no filter if one or both parsedDate is null
      return true
    })
    return { rows: newRows, errors }
  }

  return { rows, errors }
}
