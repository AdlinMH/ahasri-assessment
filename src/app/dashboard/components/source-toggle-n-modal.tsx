"use client"

import React, { useState } from "react"
import { DownloadIcon, TableIcon } from "@radix-ui/react-icons"

import Modal from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import DashboardSourceSpreadsheetTable from "./source-spreadsheet-table"

export default function DashboardSourceToggleNModal() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button id="view-source-table" type="button" onClick={() => setShowModal(true)} variant="secondary" className="!py-1" size="icon">
              <TableIcon />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>View Source Data Table</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Modal
        title="Source Data Table"
        description="Below is the source data used in the dashboard."
        className="!w-7/12 md:!max-w-7xl h-screen md:h-[580px]"
        showModal={showModal}
        setShowModal={setShowModal}
      >
        <div className="space-y-4 flex flex-col justify-between content-between">
          <DashboardSourceSpreadsheetTable hideModal={() => setShowModal(false)} />
        </div>
      </Modal>
    </>
  )
}
