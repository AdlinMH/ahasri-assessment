"use client"

import { useCallback, useEffect } from "react"
import * as d3 from "d3"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice"
import { Card, CardContent } from "@/components/ui/card"

interface DashboardStackBarPlotProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
}

export default function DashboardInvoiceStackBarPlot({ data }: DashboardStackBarPlotProps) {
  const initStackBarPlot = useCallback(() => {
    if (!data?.plot_stackbar) return

    const { plot_stackbar } = data

    // Set the dimensions and margins of the graph
    const margin = { top: 20, right: 30, bottom: 5, left: 80 }

    // Append the SVG object to the body of the page
    const svg = d3.select("#dashboard-invoice-stackbarplot")
    const width = +svg.attr("width") // - margin.left - margin.right
    const height = +svg.attr("height") - margin.top - margin.bottom

    // Remove existing content
    svg.selectAll("*").remove()

    svg
      .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`)

    // Parse the data
    // List of subgroups = header of the CSV files = soil condition here
    const subgroups = Object.keys(plot_stackbar[0]).slice(1)
    const maxYAxisDomain = (plot_stackbar[0]["paid"] as number) + (plot_stackbar[0]["unpaid"] as number)

    // List of groups = species here = value of the first column called group -> Show them on the X axis
    const groups = plot_stackbar.map((d) => d.group as string)

    // Add X axis
    const x = d3.scaleBand()
      .domain(groups)
      .range([0, width])
      .padding(0.6)
    svg.append("g")
      .attr("transform", `translate(0, ${height})`)
      .call(d3.axisBottom(x).tickSizeOuter(0))

    // Add Y axis
    const y = d3.scaleLinear()
      .domain([0, maxYAxisDomain])
      .range([height, margin.top])
      // .range([height - margin.bottom, margin.top])
    svg.append("g")
      .attr("transform", `translate(${margin.left},0)`)
      // .attr("transform", "translate(30,0)")
      .call(d3.axisLeft(y).ticks(10, ",f").tickFormat(d3.format("$,.2f")))

    // Color palette = one color per subgroup
    const color = d3.scaleOrdinal()
      .domain(subgroups)
      .range(["rgb(74 222 128)", "rgb(239 68 68)"])

    // Stack the data
    const stackedData = d3.stack()
      // @ts-ignore
      .keys(subgroups)(plot_stackbar)

    // Create a tooltip
    const tooltip = d3.select("#my_dataviz")
      .append("div")
      .style("opacity", 0)
      .attr("class", "tooltip")
      .style("background-color", "white")
      .style("border", "solid")
      .style("border-width", "1px")
      .style("border-radius", "5px")
      .style("padding", "10px")

    const mouseover = function(_event: any, d: { data: { [x: string]: any } }) {
      // @ts-ignore
      const subgroupName = d3.select(this.parentNode).datum().key
      const subgroupValue = d.data[subgroupName]
      tooltip
        .html("subgroup: " + subgroupName + "<br>" + "Value: " + subgroupValue)
        .style("opacity", 1)
    }

    const mousemove = function(event: { x: any; y: any }, _d: any) {
      tooltip.style("transform", "translateY(-55%)")
        .style("left", (event.x) / 2 + "px")
        .style("top", (event.y) / 2 - 30 + "px")
    }

    const mouseleave = function(_event: any, _d: any) {
      tooltip
        .style("opacity", 0)
    }

    // Show the bars
    svg.append("g")
      .selectAll("g")
      .data(stackedData)
      .join("g")
      // @ts-ignore
      .attr("fill", (d) => color(d.key))
      .selectAll("rect")
      .data((d) => d)
      .join("rect")
      // @ts-ignore
      .attr("x", (d) => x(d.data.group))
      .attr("y", (d) => y(d[1]))
      .attr("height", (d) => y(d[0]) - y(d[1]))
      .attr("width", x.bandwidth())
      .attr("stroke", "grey")
      .on("mouseover", mouseover)
      .on("mousemove", mousemove)
      .on("mouseleave", mouseleave)
  }, [data])

  useEffect(() => {
    initStackBarPlot()
  }, [initStackBarPlot])
  return (
    <Card>
      <CardContent className="p-4 flex items-center justify-center">
        {/* <div id="my_dataviz"></div> */}
        <svg id="dashboard-invoice-stackbarplot" width="300" height="400"></svg>
      </CardContent>
    </Card>
  )
}