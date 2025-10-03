"use client"

import { SectionTitle } from "@/components/section-title"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export function DeepDive() {
  return (
    <section className="py-12 md:py-16">
      <SectionTitle id="deep-dive" eyebrow="Deep Dive" title="Key components explained" />
      <div className="mx-auto max-w-4xl px-4 mt-6">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="eureka">
            <AccordionTrigger>Eureka (Service Discovery)</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Eureka keeps a registry of running service instances. Clients query the registry to resolve logical
              service names to concrete hosts/ports, enabling load balancing and resilience without hardcoding
              addresses. With Spring Cloud, services self‑register and heartbeat to remain in the registry.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="kafka">
            <AccordionTrigger>Kafka (Event Streaming)</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Kafka stores ordered event logs in topics. Producers (e.g., Activity) write events; Consumers (e.g., AI
              Service) read them at their own pace. Partitioning and consumer groups allow horizontal scalability,
              backpressure tolerance, and decoupling between write and read paths.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="keycloak">
            <AccordionTrigger>Keycloak (AuthN/Z, OIDC)</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Keycloak issues JWT access tokens for authenticated users and manages realms, clients, users, and roles.
              The API Gateway validates tokens (signature, audience, expiry) and forwards user identity to downstream
              services. Roles/claims enable fine‑grained authorization.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="config">
            <AccordionTrigger>Spring Cloud Config Server</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Stores externalized configuration in Git. Services fetch their configuration on startup (and can refresh),
              supporting environment‑specific profiles (dev/stage/prod) and versioned, auditable changes.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="gateway">
            <AccordionTrigger>Spring Cloud Gateway</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Edge component that routes/filters requests to internal services discovered via Eureka. Common policies
              are applied centrally: authentication, rate‑limiting, CORS, request/response mutation, and telemetry.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="ai">
            <AccordionTrigger>AI Service + Google Gemini</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              The AI Service subscribes to Kafka topics, transforms events into prompts, and calls Gemini for insights
              like workout summaries or personalized recommendations. Results are persisted or exposed via REST through
              the gateway.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
