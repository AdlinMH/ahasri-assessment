"use client"

import { useCallback, useEffect } from "react"
import d3 from "d3"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"
import { Card, CardContent } from "@/components/ui/card"
import { TPiePlot } from "@/lib/shared-types"
import { initPiePlot } from "@/lib/utils"

interface DashboardInvoicePiePlotProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
}

export default function DashboardInvoicePiePlot({ data }: DashboardInvoicePiePlotProps) {
  useEffect(() => {
    initPiePlot("#dashboard-plot-invoice-pie", data?.plot_pie)
  }, [data])

  return (
    <Card>
      <CardContent className="p-4 flex items-center justify-center">
        <svg id="dashboard-plot-invoice-pie" width="500" height="400"></svg>
      </CardContent>
    </Card>
  )
}