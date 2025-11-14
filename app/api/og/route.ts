import React from "react"
import { ImageResponse } from "@vercel/og"

export const runtime = "edge"

const calculators: Record<
  string,
  {
    title: string
    emoji: string
    description: string
    color: string
  }
> = {
  porcentaje: {
    title: "Calculadora de Porcentaje",
    emoji: "📊",
    description: "Calcula porcentajes al instante",
    color: "#3b82f6",
  },
  imc: {
    title: "Calculadora de IMC",
    emoji: "⚖️",
    description: "Calcula tu Índice de Masa Corporal",
    color: "#ef4444",
  },
  "interes-compuesto": {
    title: "Interés Compuesto",
    emoji: "💰",
    description: "Crece tu dinero exponencialmente",
    color: "#10b981",
  },
  "conversor-divisas": {
    title: "Conversor de Divisas",
    emoji: "💱",
    description: "Convierte monedas en tiempo real",
    color: "#f59e0b",
  },
  cientifica: {
    title: "Calculadora Científica",
    emoji: "🔬",
    description: "Operaciones matemáticas avanzadas",
    color: "#8b5cf6",
  },
  "conversor-unidades": {
    title: "Conversor de Unidades",
    emoji: "📏",
    description: "Convierte cualquier tipo de unidad",
    color: "#06b6d4",
  },
  edad: {
    title: "Calculadora de Edad",
    emoji: "🎂",
    description: "Calcula tu edad exacta",
    color: "#ec4899",
  },
  calorias: {
    title: "Calculadora de Calorías",
    emoji: "🔥",
    description: "Calcula tu consumo calórico",
    color: "#f97316",
  },
  propina: {
    title: "Calculadora de Propina",
    emoji: "🤝",
    description: "Calcula propinas al instante",
    color: "#6366f1",
  },
  velocidad: {
    title: "Calculadora de Velocidad",
    emoji: "⚡",
    description: "Calcula distancia, velocidad y tiempo",
    color: "#14b8a6",
  },
  prestamo: {
    title: "Calculadora de Préstamo",
    emoji: "🏦",
    description: "Calcula pagos de tu préstamo",
    color: "#0891b2",
  },
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get("slug") || ""
    const customTitle = searchParams.get("title")
    const customDescription = searchParams.get("description")

    const calculator = slug in calculators ? calculators[slug] : null
    const title =
      customTitle || calculator?.title || "CalculaFácil - Calculadoras Online Gratuitas"
    const description =
      customDescription ||
      calculator?.description ||
      "Herramientas matemáticas gratuitas y precisas"
    const emoji = calculator?.emoji || "🔢"
    const color = calculator?.color || "#3b82f6"

    const bgGradient = `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`

    return new ImageResponse(
      React.createElement(
        "div",
        {
          style: {
            width: "1200px",
            height: "630px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: bgGradient,
            fontFamily: "sans-serif",
          },
        },
        React.createElement(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "40px",
            },
          },
          React.createElement(
            "div",
            {
              style: {
                fontSize: "100px",
                marginBottom: "20px",
              },
            },
            emoji
          ),
          React.createElement(
            "div",
            {
              style: {
                fontSize: "60px",
                fontWeight: "bold",
                color: "white",
                marginBottom: "20px",
              },
            },
            title
          ),
          React.createElement(
            "div",
            {
              style: {
                fontSize: "32px",
                color: "rgba(255, 255, 255, 0.9)",
                marginBottom: "40px",
              },
            },
            description
          ),
          React.createElement(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "20px",
                color: "rgba(255, 255, 255, 0.8)",
              },
            },
            React.createElement(
              "span",
              {
                style: {
                  fontSize: "24px",
                },
              },
              "🔢"
            ),
            React.createElement(
              "span",
              {
                style: {
                  fontWeight: "600",
                },
              },
              "calculafacil.com"
            )
          )
        )
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  } catch (error) {
    console.error("OG Error:", error)
    return new Response("Failed to generate image", { status: 500 })
  }
}
