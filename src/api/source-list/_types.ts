/* eslint-disable no-use-before-define */

// Source Req and Res
export type GET_SourceListReq = {}

export type GET_SourceListRes = Source[]


/* ======================== */


export type Source = {
  Purchase_Order_Number: string
  Budget_Code: string
  Budget_Amount: number
  Project_Name: string
  Invoice_Num: string
  Invoice_Date: number
  Invoice_Amount: number
  Payment_Amount: number
}