import { type ClassValue, clsx } from "clsx"
import * as d3 from "d3"
import { twMerge } from "tailwind-merge"
import { TPiePlot } from "./shared-types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// baseURL Test Cases:
//  * window.location.origin
//  * subdomain.domain.com
//  * localhost:3000
export function getHost (baseURL?: string) {
  let { origin } = window.location
  const trailingBackSlash = /\/$/g.test(origin) ? "" : "/"
  const baseURL_ = `${origin}${trailingBackSlash}${baseURL}`
  return baseURL_
}


export const initPiePlot = (svgId: string, rows: TPiePlot[] | undefined, style?: Record<string, string>) => {
  // Step 1
  const svg = d3.select(svgId)
  const width = +svg.attr("width")
  const height = +svg.attr("height")
  const radius = Math.min(width, height) / 2.2

  // Step 2: Remove existing content
  svg.selectAll("*").remove()

  // Step 3: Data
  if (!rows) return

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
    .style("font-size", style?.fontSize || "16px")
    .style("font-weight", style?.fontWeight || "600")
}