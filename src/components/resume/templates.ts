import { TemplateM3vz } from "./TemplateM3vz";
import { TemplateK7qx } from "./TemplateK7qx";

/**
 * Every resume layout, keyed by the code used in /resume?template=CODE. To add
 * one: write the component, then add a line here - the type, the query param and
 * `pnpm resume:pdf` all pick it up.
 */
export const templates = {
  k7qx: TemplateK7qx,
  m3vz: TemplateM3vz,
};

export type ResumeTemplate = keyof typeof templates;

export const isTemplate = (code: unknown): code is ResumeTemplate =>
  typeof code === "string" && Object.hasOwn(templates, code);
