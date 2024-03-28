"use client"

import React from "react"
import { addMonths, format, startOfMonth } from "date-fns"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDateRangePicker } from "@/components/date-range-picker"
import useQueryParams from "@/hooks/use-query-params"

export type FilterByPeriodType = "this-month" | "this-year" | "custom-date"

export default function DashboardFilterByPeriod() {
  const { appendQueries, periodQuery } = useQueryParams()

  return (
    <Tabs
      className="flex space-x-4"
      {...(periodQuery ? { defaultValue: periodQuery } : {})}
    >
      {/* filter source - date range picker */}
      <TabsContent value="custom-date" className="flex items-center space-x-2 mt-0">
        <CalendarDateRangePicker />
      </TabsContent>

      {/* tab list */}
      <TabsList>
        <TabsTrigger value="this-month" onClick={() => {
          appendQueries({ period: "this-month", dateFrom: "", dateTo: "" })}
        }>
          This Month
        </TabsTrigger>

        <TabsTrigger value="this-year" onClick={() => {
          appendQueries({ period: "this-year", dateFrom: "", dateTo: "" })}
        }>
          This Year
        </TabsTrigger>

        <TabsTrigger value="custom-date" onClick={() => {
          appendQueries({ period: "custom-date", dateFrom: format(startOfMonth(new Date()), "y-MM-dd"), dateTo: format(addMonths(new Date(), 2).toDateString(), "y-M-dd") })}
        }>
          Custom Date
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
