import { setupServer } from "msw/node"
import { handlers } from "./handlers"

/**
 * Setup MSW server para tests
 */
export const server = setupServer(...handlers)
