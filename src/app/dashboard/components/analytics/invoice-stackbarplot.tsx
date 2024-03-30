"use client"

import { useCallback, useEffect } from "react"
import * as d3 from "d3"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"
import { Card, CardContent } from "@/components/ui/card"
import { initStackBarPlot } from "@/lib/utils"

interface DashboardStackBarPlotProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
}

export default function DashboardInvoiceStackBarPlot({ data }: DashboardStackBarPlotProps) {
  useEffect(() => {
    initStackBarPlot("dashboard-invoice-stackbarplot", "my_dataviz", data?.plot_stackbar)
  }, [data])

  return (
    <Card>
      <CardContent className="p-4 flex items-center justify-center">
        <div id="my_dataviz" className="relative">
          <svg id="dashboard-invoice-stackbarplot" width="300" height="400"></svg>
        </div>
      </CardContent>
    </Card>
  )
}