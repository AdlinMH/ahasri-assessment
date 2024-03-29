import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils-numbers"

interface InvoiceCardProps {
  title: string
  icon: JSX.Element
  amount: number | undefined
  count: number | undefined
  type: "total" | "paid" | "unpaid"
}

export default function CardtronCard({ title, icon, amount, count, type }: InvoiceCardProps) {
  const textColorClassName = type === "total" ? "text-gray-700" : type === "paid" ? "text-green-600" : "text-red-600"
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className={`text-normal font-medium ${textColorClassName}`}>{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-semibold ${textColorClassName}`}>{formatCurrency(amount)}</div>
        <p className="text-sm font-bold text-gray-600">/ {count} invoices</p>
      </CardContent>
    </Card>
  )
}