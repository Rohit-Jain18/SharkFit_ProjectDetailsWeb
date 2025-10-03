"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

type Node = {
  id: string
  x: number
  y: number
  w: number
  h: number
  label: string
  color?: string
  fg?: string
  sublabel?: string
}

function NodeBlock({ n }: { n: Node }) {
  return (
    <motion.g
      aria-label={`${n.label} node`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 250, damping: 24 }}
    >
      <motion.rect
        x={n.x}
        y={n.y}
        rx={14}
        width={n.w}
        height={n.h}
        style={{
          fill: n.color || "var(--card)",
          stroke: "var(--border)",
        }}
        strokeWidth={1.5}
        // Soft breathing glow
        animate={{
          filter: [
            "drop-shadow(0 0 0px rgba(102,150,255,0))",
            "drop-shadow(0 0 6px color-mix(in oklab, var(--color-chart-1) 60%, transparent))",
            "drop-shadow(0 0 0px rgba(102,150,255,0))",
          ],
        }}
        transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY }}
      />
      <text
        x={n.x + n.w / 2}
        y={n.y + n.h / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        style={{
          fill: n.fg || "var(--foreground)",
          fontSize: 16,
          fontWeight: 600,
          pointerEvents: "none",
        }}
      >
        {n.label}
      </text>
      {n.sublabel ? (
        <text
          x={n.x + n.w / 2}
          y={n.y + n.h / 2 + 18}
          textAnchor="middle"
          dominantBaseline="hanging"
          style={{
            fill: "var(--muted-foreground)",
            fontSize: 12,
            fontWeight: 500,
            pointerEvents: "none",
          }}
        >
          {n.sublabel}
        </text>
      ) : null}
    </motion.g>
  )
}

function FlowPath({
  d,
  color = "var(--primary)",
  width = 2,
  dash = "6 12",
  duration = 2.2,
  delay = 0,
  markerEnd = "url(#arrow)",
  opacity = 0.95,
  label,
}: {
  d: string
  color?: string
  width?: number
  dash?: string
  duration?: number
  delay?: number
  markerEnd?: string
  opacity?: number
  label?: string
}) {
  return (
    <g aria-label={label}>
      <motion.path
        d={d}
        fill="none"
        style={{ stroke: color, opacity }}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        markerEnd={markerEnd}
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -200 }}
        transition={{ duration, ease: "linear", repeat: Number.POSITIVE_INFINITY, delay }}
      />
      <path
        d={d}
        fill="none"
        style={{ stroke: "color-mix(in oklab, var(--foreground) 10%, transparent)" }}
        strokeWidth={width}
        opacity={0.2}
      />
    </g>
  )
}

export function AnimatedArchitecture() {
  const nodes: Node[] = [
    {
      id: "client",
      x: 40,
      y: 250,
      w: 150,
      h: 200,
      label: "Client",
      sublabel: "Postman / Frontend",
      color: "transparent",
      fg: "var(--muted-foreground)",
    },
    { id: "gateway", x: 230, y: 310, w: 170, h: 90, label: "Gateway", color: "oklch(0.43 0.12 26)", fg: "white" },
    { id: "user", x: 470, y: 160, w: 190, h: 90, label: "User", color: "oklch(0.45 0.18 332)", fg: "white" },
    { id: "activity", x: 470, y: 330, w: 190, h: 90, label: "Activity", color: "oklch(0.45 0.18 332)", fg: "white" },
    { id: "kafka", x: 720, y: 255, w: 150, h: 90, label: "Kafka", color: "oklch(0.25 0.02 280)", fg: "white" },
    { id: "ai", x: 930, y: 330, w: 190, h: 90, label: "AI Service", color: "oklch(0.45 0.18 332)", fg: "white" },
    {
      id: "gemini",
      x: 1160,
      y: 230,
      w: 100,
      h: 210,
      label: "Gemini",
      sublabel: "Google",
      color: "oklch(0.6 0.09 140)",
      fg: "black",
    },
    {
      id: "keycloak",
      x: 230,
      y: 540,
      w: 190,
      h: 75,
      label: "Keycloak",
      color: "oklch(0.51 0.17 262)",
      fg: "white",
    },
    { id: "config", x: 650, y: 540, w: 190, h: 75, label: "Config Server" },
    { id: "eureka", x: 900, y: 540, w: 190, h: 75, label: "Eureka" },
  ]

  const getCenter = (id: string) => {
    const n = nodes.find((node) => node.id === id)!
    return { x: n.x + n.w / 2, y: n.y + n.h / 2 }
  }
  const getEdge = (id: string, side: "right" | "left" | "top" | "bottom") => {
    const n = nodes.find((node) => node.id === id)!
    switch (side) {
      case "right":
        return { x: n.x + n.w, y: n.y + n.h / 2 }
      case "left":
        return { x: n.x, y: n.y + n.h / 2 }
      case "top":
        return { x: n.x + n.w / 2, y: n.y }
      case "bottom":
        return { x: n.x + n.w / 2, y: n.y + n.h }
    }
  }

  const clientCenter = getCenter("client")
  const gatewayLeft = getEdge("gateway", "left")
  const gatewayTop = getEdge("gateway", "top")
  const gatewayRight = getEdge("gateway", "right")
  const gatewayBottom = getEdge("gateway", "bottom")
  const userBottom = getEdge("user", "bottom")
  const activityTop = getEdge("activity", "top")
  const activityRight = getEdge("activity", "right")
  const kafkaLeft = getEdge("kafka", "left")
  const kafkaRight = getEdge("kafka", "right")
  const aiLeft = getEdge("ai", "left")
  const aiRight = getEdge("ai", "right")
  const aiBottom = getEdge("ai", "bottom")
  const geminiLeft = getEdge("gemini", "left")
  const keycloakTop = getEdge("keycloak", "top")

  const paths = {
    clientToGateway: `M${clientCenter.x},${clientCenter.y} C${clientCenter.x + 20},${clientCenter.y} ${gatewayLeft.x - 20},${gatewayLeft.y} ${gatewayLeft.x},${gatewayLeft.y}`,
    gatewayToUser: `M${gatewayTop.x},${gatewayTop.y} C${gatewayTop.x},${gatewayTop.y - 40} ${userBottom.x},${userBottom.y + 40} ${userBottom.x},${userBottom.y}`,
    gatewayToActivity: `M${gatewayRight.x},${gatewayRight.y} C${gatewayRight.x + 40},${gatewayRight.y} ${activityTop.x - 40},${activityTop.y - 20} ${activityTop.x},${activityTop.y}`,
    activityToKafka: `M${activityRight.x},${activityRight.y} C${activityRight.x + 30},${activityRight.y} ${kafkaLeft.x - 30},${kafkaLeft.y} ${kafkaLeft.x},${kafkaLeft.y}`,
    kafkaToAI: `M${kafkaRight.x},${kafkaRight.y} C${kafkaRight.x + 40},${kafkaRight.y} ${aiLeft.x - 40},${aiLeft.y} ${aiLeft.x},${aiLeft.y}`,
    aiToGemini: `M${aiRight.x},${aiRight.y} C${aiRight.x + 30},${aiRight.y} ${geminiLeft.x - 30},${geminiLeft.y} ${geminiLeft.x},${geminiLeft.y}`,
    aiToGatewayBottom: `M${aiBottom.x},${aiBottom.y} C${aiBottom.x},${aiBottom.y + 60} ${gatewayBottom.x + 200},${gatewayBottom.y + 60} ${gatewayBottom.x},${gatewayBottom.y}`,
    gatewayToKeycloak: `M${gatewayBottom.x},${gatewayBottom.y} C${gatewayBottom.x},${gatewayBottom.y + 60} ${keycloakTop.x},${keycloakTop.y - 60} ${keycloakTop.x},${keycloakTop.y}`,
  }

  return (
    <Card className="w-full border-2">
      <CardContent className="relative p-2 md:p-6">
        {/* Optional blue glow behind the diagram */}
        <div className="glow-blue" aria-hidden />

        <div className="w-full overflow-x-auto">
          <svg
            role="img"
            aria-label="Animated SharkFit microservices architecture"
            viewBox="0 0 1280 720"
            className="mx-auto h-[520px] w-full md:h-[680px] lg:h-[720px]"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" style={{ fill: "var(--primary)" }} />
              </marker>
            </defs>

            {/* Dashed platform boundary */}
            <rect
              x={200}
              y={60}
              width={1000}
              height={600}
              rx={18}
              fill="none"
              style={{ stroke: "var(--border)" }}
              strokeDasharray="10 10"
            />

            {/* Animated flow lines */}
            <FlowPath d={paths.clientToGateway} label="Client to Gateway" />
            <FlowPath d={paths.gatewayToUser} label="Gateway to User" delay={0.2} />
            <FlowPath d={paths.gatewayToActivity} label="Gateway to Activity" delay={0.4} />
            <FlowPath d={paths.activityToKafka} label="Activity to Kafka" delay={0.6} />
            <FlowPath d={paths.kafkaToAI} label="Kafka to AI" delay={0.8} />
            <FlowPath d={paths.aiToGemini} label="AI to Gemini" delay={1.0} />
            <FlowPath
              d={paths.aiToGatewayBottom}
              label="AI to Gateway return"
              delay={1.2}
              color="oklch(0.64 0.16 247)"
            />
            <FlowPath
              d={paths.gatewayToKeycloak}
              label="Gateway to Keycloak"
              delay={1.4}
              color="oklch(0.55 0.17 262)"
            />

            {/* Static nodes */}
            {nodes.map((n) => (
              <NodeBlock key={n.id} n={n} />
            ))}

            <title>
              Architecture: Client → Gateway → User/Activity → Kafka → AI Service → Gemini, with Keycloak auth, Eureka
              and Config Server. Nodes are static; lines animate continuously.
            </title>
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

export default AnimatedArchitecture
