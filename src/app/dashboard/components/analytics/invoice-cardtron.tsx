import { HandCoins, HandHelping, Receipt } from "lucide-react"

import { GET_AnalyticInvoiceRes } from "@/endpoints/analytic-invoice/_types"

import CardtronCard from "../cardtron-card"


interface DashboardCardtronProps {
  data: GET_AnalyticInvoiceRes | null | undefined;
}

export default function DashboardInvoiceCardtron({ data }: DashboardCardtronProps) {
  const {
    paid_invoice_amt,
    paid_invoice_count,
    unpaid_invoice_amt,
    unpaid_invoice_count,
    total_invoice_amt,
    total_invoice_count,
  } = data || {}

  return (
    <>
      <CardtronCard
        title="Total Invoice"
        icon={<Receipt size={20} className="text-gray-500" />}
        amount={total_invoice_amt}
        count={total_invoice_count}
        type="total"
      />

      <CardtronCard
        title="Paid Invoice"
        icon={<HandCoins size={20} className="text-gray-500" />}
        amount={paid_invoice_amt}
        count={paid_invoice_count}
        type="paid"
      />

      <CardtronCard
        title="Unpaid Invoice"
        icon={<HandHelping size={20} className="text-gray-500" />}
        amount={unpaid_invoice_amt}
        count={unpaid_invoice_count}
        type="unpaid"
      />
    </>
  )
}