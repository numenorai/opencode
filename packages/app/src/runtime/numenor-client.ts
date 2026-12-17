import { feedbackUrl } from "./numenor-client-defaults"

// Building with VITE_NUMENOR_CLIENT=<name> swaps this module for numenor-clients/<name>.ts (see vite.numenor.js), so
// a build holds one client's values and no other client's file. A client file exports `client` typed as
// `NumenorClient`, sets what differs and takes the rest from numenor-client-defaults.ts.
export const client = { feedbackUrl }

export type NumenorClient = typeof client
