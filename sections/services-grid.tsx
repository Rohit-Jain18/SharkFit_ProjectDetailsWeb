"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

const services = [
  {
    name: "Gateway",
    note: "Spring Cloud Gateway",
    bullets: [
      "Routes traffic to internal services via Eureka",
      "JWT validation with Keycloak public keys",
      "Cross‑cutting filters: rate‑limit, CORS, headers",
    ],
  },
  {
    name: "User Service",
    note: "Spring Boot",
    bullets: [
      "User profile & settings",
      "Receives authenticated requests from gateway",
      "Publishes/consumes internal events as needed",
    ],
  },
  {
    name: "Activity Service",
    note: "Spring Boot",
    bullets: [
      "Tracks workouts, steps, calories",
      "Publishes domain events to Kafka topics",
      "Triggers AI analysis pipeline",
    ],
  },
  {
    name: "AI Service",
    note: "Spring Boot",
    bullets: [
      "Consumes Kafka events",
      "Calls Google Gemini for insights/summaries",
      "Responds via REST or writes results to storage",
    ],
  },
  {
    name: "Kafka",
    note: "Event streaming",
    bullets: [
      "Decouples producers/consumers",
      "Scalable partitions for throughput",
      "Schema evolution via message contracts",
    ],
  },
  {
    name: "Keycloak",
    note: "AuthN/Z",
    bullets: [
      "OIDC provider issuing JWT access tokens",
      "Roles/realms/clients for fine‑grained access",
      "Integrates at the gateway edge",
    ],
  },
  {
    name: "Eureka",
    note: "Discovery",
    bullets: ["Dynamic service registry", "Enables client‑side load balancing", "Removes hardcoded host:port"],
  },
  {
    name: "Config Server",
    note: "Central config",
    bullets: ["Externalized config from Git", "Profiles per env (dev, prod)", "Hot refresh with Spring Cloud"],
  },
]

export function ServicesGrid() {
  return (
    <section className="py-12 md:py-16">
      <SectionTitle id="services" eyebrow="Capabilities" title="What each component does" />
      <div className="mx-auto max-w-6xl px-4 mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">{s.name}</CardTitle>
                <p className="text-xs text-muted-foreground">{s.note}</p>
              </CardHeader>
              <CardContent className="pb-6">
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
