"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const nav = [
  { href: "#tech", label: "Tech Stack" },
  { href: "#architecture", label: "Architecture" },
  { href: "#services", label: "Services" },
  { href: "#flow", label: "System Flow" },
  { href: "#deep-dive", label: "Deep Dive" },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "sticky top-0 z-50",
        "backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="#" className="font-mono text-sm text-muted-foreground hover:text-foreground">
          sharkfit-ai
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-muted-foreground hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="https://github.com/Rohit-Jain18/sharkfit-ai-fitness"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-primary hover:underline"
        >
          Repo →
        </a>
      </div>
    </motion.header>
  )
}
