"use client"

import { useCallback, useEffect } from "react"
import * as d3 from "d3"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"
import { Card, CardContent } from "@/components/ui/card"
import { TPiePlot } from "@/lib/shared-types"

interface DashboardInvoicePiePlotProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
}

export default function DashboardInvoicePiePlot({ data }: DashboardInvoicePiePlotProps) {
  const initPiePlot = useCallback(() => {
    // Step 1
    const svg = d3.select("#dashboard-plot-invoice-pie")
    const width = +svg.attr("width")
    const height = +svg.attr("height")
    const radius = Math.min(width, height) / 2.2

    // Step 2: Remove existing content
    svg.selectAll("*").remove()

    if (!data) return

    // Step 3: Data
    const { plot_pie: rows } = (data || {})

    // Step 4: Color scale
    const color = d3.scaleOrdinal(["rgb(74 222 128)", "rgb(239 68 68)"])

    // Step 5: Pie layout
    const pie = d3.pie<TPiePlot>().value((d) => d.value)

    // Step 6: Arc generator
    const arc = d3.arc<d3.PieArcDatum<TPiePlot>>()
      .innerRadius(0)
      .outerRadius(radius)

    // Step 7: Render slices
    const g = svg.append("g").attr("transform", `translate(${width / 2},${height / 2})`)

    const arcs = g.selectAll("path")
      .data(pie(rows))
      .enter().append("g")

    arcs.append("path")
      .attr("fill", (d) => color(d.data.name))
      .attr("d", arc)

    // Step 8: Render labels
    arcs.append("text")
      .attr("transform", (d) => `translate(${arc.centroid(d)})`)
      .attr("dy", "0.35em")
      .attr("fill", "white")
      .text((d) => `${d.data.name} (${d.data.value})`)
      .style("text-anchor", "middle")
      .style("font-family", "Arial")
      .style("font-size", "16px")
      .style("font-weight", "600")
  }, [data])

  useEffect(() => {
    initPiePlot()
  }, [initPiePlot])

  return (
    <Card>
      <CardContent className="p-4 flex items-center justify-center">
        <svg id="dashboard-plot-invoice-pie" width="500" height="400"></svg>
      </CardContent>
    </Card>
  )
}