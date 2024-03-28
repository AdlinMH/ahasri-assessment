import React, { Suspense } from "react"

import Overview from "./components/overview"

const FilterByPeriod = React.lazy(() => import("./components/filter-by-period"))
const SourceToggleNModal = React.lazy(() => import("./components/source-toggle-n-modal"))

export default function Dashboard() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between space-y-2">

        {/* page title */}
        <h2 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h2>

        {/* page actions */}
        <div className="flex items-center space-x-4">
          <Suspense fallback={<div />}>
            {/* filter */}
            <FilterByPeriod />

            {/* source table toggle and modal */}
            <SourceToggleNModal />
          </Suspense>
        </div>
      </div>

      {/* charts */}
      <Overview />
    </div>
  )
}
