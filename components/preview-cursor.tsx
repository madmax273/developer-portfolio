"use client"

import { useEffect, useRef } from "react"

export default function PreviewCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    const root = document.documentElement
    root.classList.add("p-cursor-on")

    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let frame = 0

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
    }

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element
      ring.current?.classList.toggle("is-active", !!target.closest("a, button"))
    }

    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerover", onOver)
    frame = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerover", onOver)
      cancelAnimationFrame(frame)
      root.classList.remove("p-cursor-on")
    }
  }, [])

  return (
    <>
      <div ref={ring} aria-hidden className="p-cursor-ring">
        <i />
      </div>
      <div ref={dot} aria-hidden className="p-cursor-dot" />
    </>
  )
}
