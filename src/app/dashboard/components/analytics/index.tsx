"use client"

import { useGetAnalyticInvoiceQuery } from "@/endpoints/analytic-invoice"
import useCustomQueryParams from "@/hooks/use-custom-query-params"

import DashboardInvoiceCardtron from "./invoice-cardtron"
import DashboardInvoicePiePlot from "./invoice-pieplot"
import DashboardInvoiceStackBarPlot from "./invoice-stackbarplot"

export default function DashboardAnalytics() {
  const { periodQuery, dateFromQuery, dateToQuery } = useCustomQueryParams()

  const {
    data: { data, /* success, msg, */ },
    // isPending,
    // isFetching,
  } = useGetAnalyticInvoiceQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardInvoiceCardtron data={data} />
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-4">
        <DashboardInvoiceStackBarPlot data={data} />

        <div className="lg:col-span-2">
          <DashboardInvoicePiePlot data={data} />
        </div>

      </div>
    </div>
  )
}
