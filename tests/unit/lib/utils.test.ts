import { describe, it, expect } from "vitest"
import { cn } from "@/lib/utils"

describe("cn utility function", () => {
  it("should merge class names correctly", () => {
    const result = cn("px-4", "py-2")
    expect(result).toBe("px-4 py-2")
  })

  it("should handle conditional classes", () => {
    const result = cn("px-4", false && "hidden", "py-2")
    expect(result).toBe("px-4 py-2")
  })

  it("should override conflicting Tailwind classes", () => {
    const result = cn("px-4", "px-8")
    expect(result).toBe("px-8")
  })

  it("should handle arrays of classes", () => {
    const result = cn(["px-4", "py-2"], "rounded")
    expect(result).toBe("px-4 py-2 rounded")
  })

  it("should handle undefined and null values", () => {
    const result = cn("px-4", undefined, null, "py-2")
    expect(result).toBe("px-4 py-2")
  })

  it("should merge complex class combinations", () => {
    const result = cn("bg-red-500", "hover:bg-blue-500", "bg-green-500")
    expect(result).toContain("bg-green-500")
    expect(result).toContain("hover:bg-blue-500")
  })
})
