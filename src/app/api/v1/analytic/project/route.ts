import { NextRequest } from "next/server"

import { Source } from "@/endpoints/sources"
import { getXlsxSource } from "@/lib/get-xlsx-source"
import { NextResponseSuccess } from "@/lib/api-custom"
import { PeriodQueryParams } from "@/lib/shared-types"
import { GET_AnalyticProjectRes } from "@/endpoints/analytic-project"

interface ProjectGroupItem {
  purchase_order_number: string
  project_name: string
  count: number
  has_settled: boolean
}

interface BudgetCodeGroupItem {
  budget_code: string
  project_name: string
  count: number
  has_settled: boolean
}

function groupByPurchaseOrder(input: Source[]): ProjectGroupItem[] {
  const groupedItemsMap = input.reduce((acc, item) => {
      const { purchase_order_number, project_name } = item
      if (!acc.has(purchase_order_number)) {
          acc.set(purchase_order_number, {
            purchase_order_number,
            project_name,
            count: 0,
            has_settled: input.filter((f) => f.purchase_order_number === purchase_order_number).every((i) => !!i.payment_amount)
          })
      }
      acc.get(purchase_order_number)!.count++
      return acc
  }, new Map<string, ProjectGroupItem>())

  return Array.from(groupedItemsMap.values())
}

function groupByBudgetCode(input: Source[]): BudgetCodeGroupItem[] {
  const groupedItemsMap = input.reduce((acc, item) => {
      const { budget_code, project_name } = item
      if (!acc.has(budget_code)) {
          acc.set(budget_code, {
            budget_code,
            project_name,
            count: 0,
            has_settled: input.filter((f) => f.budget_code === budget_code).every((i) => !!i.payment_amount)
          })
      }
      acc.get(budget_code)!.count++
      return acc
  }, new Map<string, BudgetCodeGroupItem>())

  return Array.from(groupedItemsMap.values())
}

export async function GET(request: NextRequest) {
  const period = request.nextUrl.searchParams.get("period") as PeriodQueryParams,
        dateFrom = request.nextUrl.searchParams.get("date-from"),
        dateTo = request.nextUrl.searchParams.get("date-to")

  const data = await getXlsxSource({ period: period as PeriodQueryParams, dateFrom, dateTo })

  const projectGroup = groupByPurchaseOrder(data?.rows || []),
        settled_project_count = projectGroup.filter((f) => f.has_settled === true).length,
        total_project_count = projectGroup.length

  const budgetCodeGroup = groupByBudgetCode(data?.rows || []),
        settled_budget_code_count = budgetCodeGroup.filter((f) => f.has_settled === true).length,
        total_budget_code_count = budgetCodeGroup.length

  return NextResponseSuccess<GET_AnalyticProjectRes>({
    data: {
      settled_project_count,
      total_project_count,
      settled_budget_code_count,
      total_budget_code_count
    }
  })
}
