"use client"

import { motion } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedArchitecture } from "@/components/animated-architecture"

export function Architecture() {
  return (
    <section className="py-12 md:py-16">
      <SectionTitle id="architecture" eyebrow="Architecture" title="System overview">
        The gateway authenticates with Keycloak and routes requests to microservices. Activity events are published to
        Kafka; the AI Service consumes these events and calls Gemini for recommendations, then persists or responds via
        APIs.
      </SectionTitle>

      <div className="mt-6">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          {/* Full-bleed container: spans the viewport even inside centered layouts */}
          <div className="relative w-screen left-1/2 -translate-x-1/2">
            <AnimatedArchitecture />
          </div>
        </motion.div>

        {/* Explanations below in a readable width */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto max-w-3xl mt-8 px-4"
        >
          <Card>
            <CardContent className="p-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Control Plane</strong>: Eureka (discovery) and Config Server provide
                dynamic service lookup and centralized configuration.
              </p>
              <p>
                <strong className="text-foreground">Data Plane</strong>: API Gateway mediates ingress. User/Activity
                services handle domain logic. Activity emits events to Kafka topics.
              </p>
              <p>
                <strong className="text-foreground">AI Plane</strong>: AI Service consumes Kafka events, enriches with
                context, calls Google Gemini, and publishes responses or exposes APIs through the gateway.
              </p>
              <p>
                <strong className="text-foreground">Security</strong>: Keycloak provides OAuth2/OIDC. Gateway validates
                tokens and propagates identity to downstream services.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
