/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "*.html?raw" {
  const content: string;
  export default content;
}

declare module "*/tidecrestDocument.js" {
  export const buildTidecrestDocument: (variant: any) => string | undefined;
}

declare module "*/meridianDocument.js" {
  export const buildMeridianDocument: (variant: any, presentation?: string) => string | undefined;
}

declare module "*/asciiFieldDocuments.js" {
  export const buildAsciiFieldDocument: (variant: any) => string | undefined;
}

declare module "*/betawiseGlobeDocument.js" {
  export const buildBetawiseGlobeDocument: (variant: any) => string | undefined;
}

declare module "*/NocturneScene" {
  export type NocturneVariant = string;
  export const NOCTURNE_TITLES: Record<string, string>;
  export const NOCTURNE_VARIANTS: readonly string[];
  export const buildNocturneDocument: (variant: any) => string | undefined;
}

declare module "*/sandboxedPageDocument" {
  export const buildSandboxedPageDocument: (source: string, options?: any) => string;
}

declare module "*/SylvaLivingWorldScene" {
  export const MAPLE_AUTUMN_STYLE: string;
  export const SAKURA_SUNSET_STYLE: string;
  export const SEQUOIA_MIST_STYLE: string;
  export const applyMapleAutumnVariant: (source: string) => string;
  export const applySakuraSunsetVariant: (source: string) => string;
  export const applySequoiaMistVariant: (source: string) => string;
}
