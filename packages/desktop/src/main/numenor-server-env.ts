export const numenorServerEnv = {
  // OpenCode's free models send prompts to opencode.ai, so Dax uses only providers the user connects.
  OPENCODE_DISABLE_FREE_MODELS: "1",
  // Dax uses the model catalog bundled at build time instead of fetching it from models.opencode.ai.
  OPENCODE_DISABLE_MODELS_FETCH: "1",
}
