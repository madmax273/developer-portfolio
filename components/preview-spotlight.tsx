"use client"

import { useEffect } from "react"

export default function PreviewSpotlight() {
  useEffect(() => {
    const root = document.documentElement
    const onMove = (e: PointerEvent) => {
      root.style.setProperty("--mx", `${e.clientX}px`)
      root.style.setProperty("--my", `${e.clientY}px`)
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return <div aria-hidden className="p-spot" />
}
