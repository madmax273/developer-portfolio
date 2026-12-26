"use client"

import type React from "react"
import { usePathname } from "next/navigation"

export default function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode
  footer: React.ReactNode
  children: React.ReactNode
}) {
  const pathname = usePathname()
  if (pathname.startsWith("/preview")) return <>{children}</>

  return (
    <>
      {header}
      <div className="flex-1">{children}</div>
      {footer}
    </>
  )
}
