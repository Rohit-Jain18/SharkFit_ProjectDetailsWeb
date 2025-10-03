"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { SectionTitle } from "@/components/section-title"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    title: "1) Client → Gateway",
    body: "Frontend or Postman sends a request with a Keycloak access token. Gateway verifies the JWT and routes via Eureka.",
  },
  {
    title: "2) Gateway → Activity",
    body: "Activity service records the action (e.g., workout). It emits a domain event to Kafka.",
  },
  {
    title: "3) Kafka topics",
    body: "Events are appended to topics/partitions. Consumers scale independently, decoupled from producers.",
  },
  {
    title: "4) Kafka → AI Service",
    body: "AI Service consumes events, enriches with context, and calls Google Gemini for insights.",
  },
  {
    title: "5) AI → Response Channel",
    body: "AI Service persists results and/or exposes REST endpoints to be consumed back through the Gateway.",
  },
  {
    title: "6) Control Plane",
    body: "Eureka and Config Server keep services discoverable and consistently configured across environments.",
  },
]

export function Flow() {
  const [index, setIndex] = useState(0)
  const next = () => setIndex((i) => (i + 1) % steps.length)
  const prev = () => setIndex((i) => (i - 1 + steps.length) % steps.length)

  return (
    <section className="py-12 md:py-16">
      <SectionTitle id="flow" eyebrow="Flow" title="Request and event journey" />
      <div className="mx-auto max-w-4xl px-4 mt-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between gap-3">
              <Button variant="secondary" onClick={prev} className="rounded-md">
                Prev
              </Button>
              <div className="w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sm text-muted-foreground">{steps[index].title}</p>
                    <h3 className="text-lg mt-1">{steps[index].body}</h3>
                  </motion.div>
                </AnimatePresence>
              </div>
              <Button onClick={next} className="rounded-md">
                Next
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className={`h-2 w-2 rounded-full ${i === index ? "bg-primary" : "bg-muted"}`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mx-auto max-w-6xl px-4 mt-6">
        <img
          src="/images/structure.png"
          alt="Project folders: activityservice, aiservice, configServer, eureka, gateway, sharkit-frontend, userservice"
          className="rounded-md border w-full md:w-[480px]"
        />
      </div>
    </section>
  )
}
