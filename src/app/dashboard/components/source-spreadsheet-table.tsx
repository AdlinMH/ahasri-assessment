"use client"

import { useCallback, useEffect, useState } from "react"
import Spreadsheet, { CellBase, Matrix } from "react-spreadsheet"
import { DownloadIcon } from "@radix-ui/react-icons"

import { Button } from "@/components/ui/button"
import { Source, useGetSourceListQuery } from "@/endpoints/source-list"

interface ISourceSpreadsheetData {
  [key: string]: any
}

interface ISourceSpreadsheet {
  json: ISourceSpreadsheetData[],
  data: Matrix<CellBase<any>>,
  columnLables: string[] | undefined,
}

export default function DashboardSourceSpreadsheetTable({ hideModal }: { hideModal: () => void }) {
  const [spreadsheetData, setSpreadsheetData] = useState<ISourceSpreadsheet>({ json: [], data: [], columnLables: [] })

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
        columnLables: Object.keys(sourceData?.[0]).map((x) => x.replace(/_/g, " "))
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
    <>
      <div className="flex flex-col w-full max-h-[400px] overflow-auto space-y-4">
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

      {!!data && (
        <div className="flex space-x-4">
          <Button className="!h-9 ml-auto">
            <DownloadIcon className="mr-2 h-4 w-4" /> Export
          </Button>

          <Button variant="secondary" onClick={hideModal}>
            Close
          </Button>
        </div>
      )}
    </>
  )
}
