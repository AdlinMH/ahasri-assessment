"use client"

import { useGetAnalyticInvoiceQuery } from "@/endpoints/analytic-invoice"
import useCustomQueryParams from "@/hooks/use-custom-query-params"

import DashboardCardtron from "./cardtron"

export default function DashboardAnalytics() {
  const { periodQuery, dateFromQuery, dateToQuery } = useCustomQueryParams()

  const {
    data: { data, /* success, msg, */ },
    isPending,
    isFetching,
  } = useGetAnalyticInvoiceQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  return (
    <div>
      <DashboardCardtron data={data} />
    </div>
  )
}
