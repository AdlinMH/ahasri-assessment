"use client"

import React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDateRangePicker } from "@/components/date-range-picker"

export default function DashboardFilterByPeriod() {
  return (
    <Tabs defaultValue="monthly" className="flex space-x-4">
      {/* filter source - date range picker */}
      <TabsContent value="custom-date" className="flex items-center space-x-2 mt-0">
        <CalendarDateRangePicker />
      </TabsContent>

      {/* tab list */}
      <TabsList>
        <TabsTrigger value="monthly">Monthly</TabsTrigger>
        <TabsTrigger value="yearly">Yearly</TabsTrigger>
        <TabsTrigger value="custom-date">Custom Date</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
