"use client"

import { useEffect } from "react"

import { DownloadIcon } from "@radix-ui/react-icons"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDateRangePicker } from "@/components/date-range-picker"
import { useGetSourceListQuery } from "@/api/source-list"
import { Button } from "@/components/ui/button"

import Overview from "./components/tab-overview"
import Source from "./components/tab-source"

export default function Dashboard() {
  const {
    data: {
      data,
      success,
      msg,
    },
    isPending,
    isFetching,
  } = useGetSourceListQuery({ limit: 10, offset: 0 })

  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <div className="flex items-center justify-between space-y-2">
        {/* page title */}
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>

        {/* page actions */}
        <div className="flex items-center space-x-5">
          {/* tab list */}
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="source">Source</TabsTrigger>
          </TabsList>

          {/* filter source - date range picker */}
          <div className="flex items-center space-x-2">
            <CalendarDateRangePicker />
            <Button className="!h-9">
              <DownloadIcon className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
        </div>

      </div>

      {/* tab contents - overview */}
      <TabsContent value="overview" className="space-y-4">
        <Overview />
      </TabsContent>

      {/* tab contents - source */}
      <TabsContent value="source" className="space-y-4">
        <Source />
      </TabsContent>
    </Tabs>
  )
}
