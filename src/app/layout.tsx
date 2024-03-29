import React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

import { UserNav } from "@/components/user-nav"
import { Providers as ReactQueryProvider } from "@/lib/react-query/providers"

import "../styles/globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AHasri Assignment",
  description: "CALX Candidates Assessment",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={inter.className}>
        <div className="flex flex-col">
          <div className="border-b">
            <div className="flex h-16 items-center px-4">
              <h1 className="text-xl font-semibold tracking-tight">
                AHasri-Assessment
              </h1>

              <div className="ml-auto">
                <UserNav />
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4 p-8 pt-6">
            <ReactQueryProvider>
              {children}
            </ReactQueryProvider>
          </div>
        </div>
      </body>
    </html>
  )
}
