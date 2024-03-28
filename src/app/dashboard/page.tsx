import React, { Suspense } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDateRangePicker } from "@/components/date-range-picker"

import Overview from "./components/tab-overview"

const Source = React.lazy(() => import("./components/tab-source"))

export default function Dashboard() {
  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <div className="flex items-center justify-between space-y-2">
        {/* page title */}
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>

        {/* page actions */}
        <div className="flex items-center space-x-5">
          {/* filter source - date range picker */}
          <div className="flex items-center space-x-2">
            <CalendarDateRangePicker />
          </div>

          {/* tab list */}
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="source">View Source</TabsTrigger>
          </TabsList>
        </div>
      </div>

      {/* tab contents - overview */}
      <TabsContent value="overview" className="space-y-4">
        <Overview />
      </TabsContent>

      {/* tab contents - source */}
      <TabsContent value="source" className="space-y-4">
        <Suspense fallback={null}>
          <Source />
        </Suspense>
      </TabsContent>
    </Tabs>
  )
}
