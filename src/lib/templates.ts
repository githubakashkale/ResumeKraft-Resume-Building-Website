/**
 * templates.ts
 *
 * Public entry point for the resume template system.
 * Individual templates live in ./templates/<name>.ts
 * Shared utilities live in ./templates/_shared.ts
 */

import type { ResumeSection, ResumeTemplate } from "@/types/resume";
import type { ResumeRenderOptions } from "@/types/resume-editor";

import { renderAthens } from "./templates/athens";
import { renderParis } from "./templates/paris";
import { renderAmsterdam } from "./templates/amsterdam";
import { renderStockholm } from "./templates/stockholm";
import { renderBerlin } from "./templates/berlin";
import { renderNewYork } from "./templates/new_york";
import { renderLondon } from "./templates/london";
import { renderHelsinki } from "./templates/helsinki";
import { renderPrague } from "./templates/prague";
import { renderShanghai } from "./templates/shanghai";
import { renderBrussels } from "./templates/brussels";
import { renderVienna } from "./templates/vienna";
import { renderSydney } from "./templates/sydney";
import { renderSantiago } from "./templates/santiago";
import { renderTokyo } from "./templates/tokyo";
import { renderModernSingle } from "./templates/modern";

// Re-export shared utilities so existing importers of templates.ts keep working
export { escapeHtml } from "./templates/_shared";

export function renderResumeTemplate(
  data: ResumeSection,
  template: ResumeTemplate = "modern",
  options?: ResumeRenderOptions
) {
  switch (template) {
    case "athens":
      return renderAthens(data, options);
    case "paris":
      return renderParis(data, options);
    case "amsterdam":
      return renderAmsterdam(data, options);
    case "stockholm":
      return renderStockholm(data, options);
    case "berlin":
      return renderBerlin(data, options);
    case "new_york":
      return renderNewYork(data, options);
    case "london":
      return renderLondon(data, options);
    case "helsinki":
      return renderHelsinki(data, options);
    case "prague":
      return renderPrague(data, options);
    case "shanghai":
      return renderShanghai(data, options);
    case "brussels":
      return renderBrussels(data, options);
    case "vienna":
      return renderVienna(data, options);
    case "sydney":
      return renderSydney(data, options);
    case "santiago":
      return renderSantiago(data, options);
    case "tokyo":
      return renderTokyo(data, options);
    case "classic":
    case "minimal":
    case "professional":
    case "creative":
    case "modern":
    default:
      return renderModernSingle(data, options);
  }
}
