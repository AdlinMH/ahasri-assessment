import { HandCoins, HandHelping, Receipt } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice/_types"
import { formatCurrency } from "@/lib/utils-numbers"

interface InvoiceCardProps {
  title: string
  icon: JSX.Element
  amount: number | undefined
  count: number | undefined
  type: "total" | "paid" | "unpaid"
}

function InvoiceCard({ title, icon, amount, count, type }: InvoiceCardProps) {
  const textColorClassName = type === "total" ? "" : type === "paid" ? "text-green-600" : "text-red-600"
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={`text-sm font-medium ${textColorClassName}`}>{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-semibold ${textColorClassName}`}>{formatCurrency(amount)}</div>
        <p className="text-sm font-bold text-gray-600">/ {count} invoices</p>
      </CardContent>
    </Card>
  )
}

interface DashboardCardtronProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
}

export default function DashboardCardtron({ data }: DashboardCardtronProps) {
  const {
    paid_invoice_amt,
    paid_invoice_count,
    unpaid_invoice_amt,
    unpaid_invoice_count,
    total_invoice_amt,
    total_invoice_count,
  } = data || {}

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <InvoiceCard
        title="Total Invoice"
        icon={<Receipt size={16} className="text-gray-500" />}
        amount={total_invoice_amt}
        count={total_invoice_count}
        type="total"
      />

      <InvoiceCard
        title="Paid Invoice"
        icon={<HandCoins size={16} className="text-gray-500" />}
        amount={paid_invoice_amt}
        count={paid_invoice_count}
        type="paid"
      />

      <InvoiceCard
        title="Unpaid Invoice"
        icon={<HandHelping size={16} className="text-gray-500" />}
        amount={unpaid_invoice_amt}
        count={unpaid_invoice_count}
        type="unpaid"
      />
    </div>
  )
}