"use client"

import { useCallback, useEffect, useState } from "react"
import Spreadsheet from "react-spreadsheet"

import { Source, useGetSourceListQuery } from "@/api/source-list"

import { ISouceUploadedSpreadsheet, ISourceUploadedSpreadsheetData } from "./_types"

export default function DashboardTabOverview() {
  const [spreadsheetData, setSpreadsheetData] = useState<ISouceUploadedSpreadsheet>({ json: [], data: [], columnLables: [] })

  const {
    data: { data, /* success, msg, */ },
    isPending,
    isFetching,
  } = useGetSourceListQuery()

  const getSpreadsheetData = useCallback((sourceData: Source[] | undefined) => {
    if (sourceData) {
      return ({
        json: sourceData,
        data: sourceData.map((x) => Object.values(x).map((y, i) => ({ value: y, readOnly: true, className: "!text-black" }))),
        columnLables: Object.keys(sourceData?.[0]).map((x) => x.replace("_", " "))
      })
    } else {
      return {
        json: [],
        data: [],
        columnLables: [],
      }
    }
  }, [])

  useEffect(() => {
    if (data) {
      const result = getSpreadsheetData(data)
      setSpreadsheetData(result)
    }
  }, [data, getSpreadsheetData])

  return (
    <div className="w-full overflow-auto">
      <span className="inline-block font-sm mb-5 text-slate-500">
        Below is the source data used in the dashboard.
      </span>

      {!!data && (
        <Spreadsheet
          data={spreadsheetData?.data}
          columnLabels={spreadsheetData?.columnLables}
        />
      )}

      {(isPending || isFetching) ? (
        <div className="flex flex-col items-center justify-center">
          <div className="text-xl">Loading...</div>
        </div>
      ) : (
        !data && (
          <div className="flex flex-col items-center justify-center">
            <div className="text-xl">No source available</div>
          </div>
        )
      )}

    </div>
  )
}
