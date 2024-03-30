import { Building2 } from "lucide-react"

import ProjectCardtronCard from "./project-cardtron-card"
import { GET_AnalyticProjectRes } from "@/endpoints/analytic-project"
import { ReactNode } from "react"

interface DashboardProjectCardtronProps {
  data: GET_AnalyticProjectRes | null | undefined
}

export default function DashboardProjectCardtron({ data }: DashboardProjectCardtronProps) {
  const {
    settled_project_count,
    total_project_count,
  } = data || {}

  return (
    <>
      <ProjectCardtronCard
        title="Project Settlement"
        icon={<Building2 size={16} className="text-gray-500" />}
        settledCount={settled_project_count}
        totalCount={total_project_count}
        className="lg:row-span-2"
        svgId={"dashboard-plot-project-count-pie"}
        svgComponent={() => (<svg id="dashboard-plot-project-count-pie" width="150" height="150"></svg>)}
        />
      {/* <ProjectCardtronCard
        title="Budget Code Invoices"
        icon={<Receipt size={20} className="text-gray-500" />}
        paidOffCount={30}
        totalCount={45}
        className="lg:row-span-2"
      /> */}
    </>
  )
}