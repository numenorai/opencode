export const numenorServerEnv = {
  // Dax needs its own registration and data so it never replaces OpenCode's server.
  OPENCODE_DIR_NAME: "dax-desktop",
  // OpenCode's free models send prompts to opencode.ai, so Dax uses only providers the user connects.
  OPENCODE_DISABLE_FREE_MODELS: "1",
  // Dax uses the model catalog bundled at build time instead of fetching it from models.opencode.ai.
  OPENCODE_DISABLE_MODELS_FETCH: "1",
}

// Keep Dax off OpenCode's port and below the dynamic port ranges on all three platforms.
export const numenorServerPort = 31244
