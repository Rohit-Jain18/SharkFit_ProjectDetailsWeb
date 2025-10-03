"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { Card, CardContent } from "@/components/ui/card"

const items = [
  { name: "Spring Cloud Gateway", desc: "Single entry point, route & filter requests" },
  { name: "Kafka", desc: "Event streaming backbone for Activity -> AI" },
  { name: "Eureka", desc: "Service discovery and registry" },
  { name: "Config Server", desc: "Centralized, versioned application configs" },
  { name: "Keycloak", desc: "Open‑source Identity and Access Management" },
  { name: "User Service", desc: "Profile & identity propagation" },
  { name: "Activity Service", desc: "Domain events to Kafka" },
  { name: "AI Service + Gemini", desc: "Consume events, generate insights" },
  { name: "React Frontend", desc: "SPA consuming gateway APIs" },
]

export function TechStack() {
  return (
    <section className="py-12 md:py-16">
      <SectionTitle id="tech" eyebrow="Stack" title="Technologies used" />
      <div className="mx-auto max-w-6xl px-4 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={it.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
          >
            <Card className="h-full">
              <CardContent className="p-4">
                <p className="font-medium">{it.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{it.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
