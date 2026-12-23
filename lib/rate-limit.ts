/**
 * Simple rate limiting implementation
 * Useful for API endpoints to prevent abuse and DoS attacks
 */

interface RateLimitConfig {
  /** Nombre del cupo: cada endpoint cuenta por separado */
  name: string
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

// Contador en memoria: vale para una sola instancia y es el respaldo si no hay almacén compartido
const rateLimitStore = new Map<string, RateLimitEntry>()

function countInMemory(key: string, window: number): RateLimitEntry {
  const now = Date.now()
  let entry = rateLimitStore.get(key)

  if (!entry || now > entry.resetTime) {
    entry = { count: 0, resetTime: now + window }
    rateLimitStore.set(key, entry)
  }

  entry.count++
  return entry
}

/** Redis por HTTP (Upstash, o el almacén de Vercel Marketplace, que usa los nombres KV_) */
function sharedStore() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  return url && token ? { url, token } : null
}

async function countShared(store: { url: string; token: string }, key: string, window: number): Promise<RateLimitEntry> {
  const response = await fetch(`${store.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${store.token}` },
    // SET NX abre la ventana con su caducidad solo si no existía
    body: JSON.stringify([
      ["SET", key, "0", "PX", String(window), "NX"],
      ["INCR", key],
      ["PTTL", key],
    ]),
    cache: "no-store",
    signal: AbortSignal.timeout(1000),
  })
  if (!response.ok) throw new Error(`Rate limit store: ${response.status}`)

  const [, count, ttl] = (await response.json()) as { result: number }[]
  if (typeof count?.result !== "number" || typeof ttl?.result !== "number") {
    throw new Error("Rate limit store: respuesta inesperada")
  }
  return { count: count.result, resetTime: Date.now() + Math.max(0, ttl.result) }
}

/**
 * Rate limiter para rutas de API, por IP.
 * Con un almacén Redis configurado el límite es común a todas las instancias;
 * sin él, o si falla, cuenta en memoria.
 *
 * @example
 * const { success } = await rateLimit(request, { name: "convert", limit: 10 })
 */
export async function rateLimit(request: Request, config: RateLimitConfig) {
  const { name, limit, window = 3600000, keyGenerator } = config
  const client = keyGenerator ? keyGenerator(request) : getClientIp(request) || "unknown"
  const key = `ratelimit:${name}:${client}`

  const store = sharedStore()
  let entry: RateLimitEntry
  try {
    entry = store ? await countShared(store, key, window) : countInMemory(key, window)
  } catch (error) {
    console.error("Rate limit compartido no disponible:", error)
    entry = countInMemory(key, window)
  }

  return {
    success: entry.count <= limit,
    remaining: Math.max(0, limit - entry.count),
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
