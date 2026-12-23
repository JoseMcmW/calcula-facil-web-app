/**
 * Simple rate limiting implementation
 * Useful for API endpoints to prevent abuse and DoS attacks
 */

interface RateLimitConfig {
  /** Maximum number of requests allowed */
  limit: number
  /** Time window in milliseconds (default: 1 hour) */
  window?: number
  /** Custom key generator function (default: IP address) */
  keyGenerator?: (request: Request) => string
}

interface RateLimitEntry {
  count: number
  resetTime: number
}

// Simple in-memory store for rate limiting
const rateLimitStore = new Map<string, RateLimitEntry>()

/**
 * Simple rate limiter middleware for API routes
 * Uses IP address as the key for tracking requests
 *
 * @param request Next.js Request object
 * @param config Rate limit configuration
 * @returns { success: boolean, remaining: number, resetTime: number }
 *
 * @example
 * const { success } = rateLimit(request, { limit: 10, window: 3600000 })
 * if (!success) {
 *   return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })
 * }
 */
export function rateLimit(request: Request, config: RateLimitConfig) {
  const { limit, window = 3600000, keyGenerator } = config

  // Get the key for rate limiting (IP address or custom key)
  const key = keyGenerator
    ? keyGenerator(request)
    : getClientIp(request) || "unknown"

  const now = Date.now()
  const entry = rateLimitStore.get(key)

  // Reset if window has passed
  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + window,
    })

    return {
      success: true,
      remaining: limit - 1,
      resetTime: now + window,
    }
  }

  // Check if limit exceeded
  if (entry.count >= limit) {
    return {
      success: false,
      remaining: 0,
      resetTime: entry.resetTime,
    }
  }

  // Increment count
  entry.count++

  return {
    success: true,
    remaining: limit - entry.count,
    resetTime: entry.resetTime,
  }
}

/**
 * Get client IP address from request headers
 * Works with Vercel and other proxies
 */
export function getClientIp(request: Request): string | null {
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    // Take the first IP if there are multiple
    return forwardedFor.split(",")[0].trim()
  }

  const realIp = request.headers.get("x-real-ip")
  if (realIp) {
    return realIp
  }

  // Fallback to other headers that might contain IP
  return (
    request.headers.get("cf-connecting-ip") || // Cloudflare
    request.headers.get("x-client-ip") ||
    null
  )
}

/**
 * Cleanup old rate limit entries (run periodically)
 * Prevents memory leaks from accumulating old entries
 */
export function cleanupRateLimitStore() {
  const now = Date.now()
  const toDelete: string[] = []

  rateLimitStore.forEach((entry, key) => {
    if (now > entry.resetTime) {
      toDelete.push(key)
    }
  })

  toDelete.forEach((key) => {
    rateLimitStore.delete(key)
  })

  return toDelete.length
}
