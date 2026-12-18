import { Mark, Splash } from "./logo"

const docs = `### Overview
OpenCode logo assets: mark and splash.

Use Mark for compact spaces and Splash for hero sections.

### API
- \`Mark\` and \`Splash\` accept a CSS class for sizing. \`Splash\` also accepts a ref.

### Variants and states
- Multiple logo variants for different contexts.

### Behavior
- Pure SVG rendering.

### Accessibility
- Provide title/aria-label when logos convey meaning.

### Theming/tokens
- Uses theme color tokens via CSS variables.

`

export default {
  title: "UI/Logo",
  id: "components-logo",
  component: Mark,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: docs,
      },
    },
  },
}

export const Basic = {
  render: () => (
    <div style={{ display: "grid", gap: "16px", "align-items": "start" }}>
      <div>
        <div style={{ color: "var(--text-weak)", "font-size": "12px" }}>Mark</div>
        <Mark />
      </div>
      <div>
        <div style={{ color: "var(--text-weak)", "font-size": "12px" }}>Splash</div>
        <Splash class="h-[100px] w-20" />
      </div>
    </div>
  ),
}

export const CompactMark = { render: () => <Mark /> }

export const SplashMark = { render: () => <Splash class="h-[100px] w-20" /> }
