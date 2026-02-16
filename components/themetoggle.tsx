"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { MoonIcon, Sun } from "lucide-react"
import {motion} from "framer-motion"

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  // Avoid hydration mismatch: don't render until mounted
  if (!mounted) {
    return (
      <button
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm"
        aria-label="Toggle theme"
      />
    )
  }

  const isDark = (theme === "system" ? resolvedTheme : theme) === "dark"

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm cursor-pointer shadow-accent shadow-xs hover:shadow-md duration-100"
      aria-label="Toggle theme"
        whileHover={{scale: 1.03, y: -1}}
    >
      {isDark ? <MoonIcon></MoonIcon> : <Sun></Sun>}
    </motion.button>
  )
}