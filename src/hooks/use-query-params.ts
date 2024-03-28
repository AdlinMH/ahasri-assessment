"use client"

import React, { useCallback, useMemo } from "react"
import { addMonths, format, startOfMonth } from "date-fns"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDateRangePicker } from "@/components/date-range-picker"

export type FilterByPeriodType = "this-month" | "this-year" | "custom-date"

export default function useQueryParams() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const appendQueries = useCallback((queries: Record<string, string>) => {
    // get current query
    const currentQueries = new URLSearchParams(Array.from(searchParams.entries()))

    // now you got a read/write object
    Object.entries(queries).map(([key, value]) => {
      if (!value) {
        currentQueries.delete(key)
      } else {
        currentQueries.set(key, value.trim())
      }
    })

    // cast to string
    const search = currentQueries.toString()
    const query = search ? `?${search}` : ""

    // push to query
    router.push(`${pathname}${query}`)
  }, [pathname, router, searchParams])


  const periodQuery = useMemo(() => {
    const period = searchParams.get("period")
    return ["this-month", "this-year", "custom-date"].includes(period || "") ? period : ""
  }, [searchParams])

  return {
    appendQueries,
    periodQuery,
  }
}
