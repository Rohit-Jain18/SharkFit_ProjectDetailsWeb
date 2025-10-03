"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="glow-blue" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-balance text-3xl md:text-5xl font-semibold tracking-tight"
        >
          SharkFit AI Fitness
          <span className="block text-muted-foreground text-xl md:text-2xl mt-3">
            Event‑driven microservices with Spring Cloud, Kafka, Keycloak, and Gemini
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-6 text-pretty text-muted-foreground max-w-2xl"
        >
          A production‑style architecture featuring API Gateway, User & Activity services, AI service powered by
          Google&apos;s Gemini, centralized configuration, and service discovery.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Link href="#architecture">
            <Button className="rounded-md">Explore Architecture</Button>
          </Link>
          <a href="https://github.com/Rohit-Jain18/sharkfit-ai-fitness" target="_blank" rel="noreferrer">
            <Button variant="secondary" className="rounded-md">
              View Repository
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
