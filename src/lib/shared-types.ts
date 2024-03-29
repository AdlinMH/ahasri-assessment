/* eslint-disable no-use-before-define */

export interface SourceFilterBy {
  period?: PeriodQueryParams | null
  dateFrom?: string | null
  dateTo?: string | null
}

export type PeriodQueryParams = "this-month" | "this-year" | "custom-date" | ""
