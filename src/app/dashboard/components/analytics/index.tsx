"use client"

import { useGetAnalyticInvoiceQuery } from "@/endpoints/analytic-invoice"
import useCustomQueryParams from "@/hooks/use-custom-query-params"

import DashboardInvoiceCardtron from "./invoice-cardtron"
import DashboardInvoicePiePlot from "./invoice-pieplot"
import DashboardInvoiceStackBarPlot from "./invoice-stackbarplot"
import DashboardProjectCardtron from "./project-cardtron"
import { useGetAnalyticProjectQuery } from "@/endpoints/analytic-project"
import DashboardProjectBarPlot from "./project-barplot"
import DashboardBudgetCodeBarPlot from "./budgetcode-barplot"

export default function DashboardAnalytics() {
  const { periodQuery, dateFromQuery, dateToQuery } = useCustomQueryParams()

  const {
    data: { data: invoiceData, /* success, msg, */ },
    // isPending,
    // isFetching,
  } = useGetAnalyticInvoiceQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  const {
    data: { data: projectData, /* success, msg, */ },
    // isPending,
    // isFetching,
  } = useGetAnalyticProjectQuery({ period: periodQuery, "date-from": dateFromQuery, "date-to": dateToQuery })

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:col-span-3">
        <DashboardInvoiceCardtron data={invoiceData} />

        <div className="lg:row-span-3">
          <DashboardInvoiceStackBarPlot data={invoiceData} />
        </div>

        <div className="lg:row-span-3 lg:col-span-2">
          <DashboardInvoicePiePlot data={invoiceData} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-rows-4">
        <DashboardProjectCardtron data={projectData} />
      </div>

      <div className="col-span-4">
        <DashboardProjectBarPlot data={projectData} />
      </div>

      <div className="col-span-4">
        <DashboardBudgetCodeBarPlot data={projectData} />
      </div>
    </div>
  )
}
