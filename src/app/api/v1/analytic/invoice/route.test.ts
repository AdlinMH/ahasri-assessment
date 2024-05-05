import { testApiHandler } from "next-test-api-route-handler" // Must always be first
import { describe, expect, it, vi } from "vitest"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice/_types"
import { ApiResponse } from "@/lib/api-custom/_types"

import * as appHandler from "./route"

describe("GET /api/v1/analytic/invoice", () => {
  it("should return all data", async () => {
    await testApiHandler({
      url: "/dashboard?period=all",
      appHandler,
    test: async ({ fetch }) => {
      const response = await fetch()
      expect(response.status).toBe(200)
      const responseData: ApiResponse<GET_AnalyticInvoiceRes> = await response.json()
      const { success } = responseData || {}
      expect(success).toBe(true)
    }
    })
  })

  it("should return current month data", async () => {
    await testApiHandler({
      url: "/dashboard?period=this-month",
      appHandler,
    test: async ({ fetch }) => {
      const response = await fetch()
      expect(response.status).toBe(200)
      const responseData: ApiResponse<GET_AnalyticInvoiceRes> = await response.json()
      const { success } = responseData || {}
      expect(success).toBe(true)
    }
    })
  })

  it("should return current year data", async () => {
    await testApiHandler({
      url: "/dashboard?period=this-year",
      appHandler,
    test: async ({ fetch }) => {
      const response = await fetch()
      expect(response.status).toBe(200)
      const responseData: ApiResponse<GET_AnalyticInvoiceRes> = await response.json()
      const { success, data } = responseData || {}
      expect(success).toBe(true)
    }
    })
  })

  it("should return 0 of each object for correct period query params but empty data", async () => {
    await testApiHandler({
      url: "/dashboard?period=custom-date&date-from=1970-01-01&date-to=1970-01-31",
      appHandler,
    test: async ({ fetch }) => {
      const response = await fetch()
      expect(response.status).toBe(200)
      const responseData: ApiResponse<GET_AnalyticInvoiceRes> = await response.json()
      const { success, data } = responseData || {}
      expect(success).toBe(true)
      expect(data?.paid_invoice_count).toBe(0)
      expect(data?.paid_invoice_amt).toBe(0)
      expect(data?.unpaid_invoice_count).toBe(0)
      expect(data?.unpaid_invoice_amt).toBe(0)
      expect(data?.total_invoice_count).toBe(0)
      expect(data?.total_invoice_amt).toBe(0)
    }
    })
  })

  // Add more test cases for different query params combinations or edge cases
})
