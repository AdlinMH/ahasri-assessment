/* eslint-disable no-use-before-define */

import { CellBase, Matrix } from "react-spreadsheet"

export interface ISouceUploadedSpreadsheet {
  json: ISourceUploadedSpreadsheetData[],
  data: Matrix<CellBase<any>>,
  columnLables: string[] | undefined,
}

export interface ISourceUploadedSpreadsheetData {
  [key: string]: any
}