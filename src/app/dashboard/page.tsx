import React, { Suspense } from "react"

import FilterByPeriod from "./components/filter-by-period"
import SourceToggleNModal from "./components/source-toggle-n-modal"
import DashboardAnalytics from "./components/analytics"

export default function Dashboard() {
  return (
    <div className="space-y-4">
      {/* page header */}
      <div className="flex items-center justify-between space-y-2">
        {/* page title */}
        <h2 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h2>

        {/* page actions */}
        <div className="flex items-center space-x-4">
          {/* filter */}
          <FilterByPeriod />

          {/* source table toggle and modal */}
          <SourceToggleNModal />
        </div>
      </div>

      {/* charts */}
      <Suspense fallback={null}>
        <DashboardAnalytics />
      </Suspense>
    </div>
  )
}
