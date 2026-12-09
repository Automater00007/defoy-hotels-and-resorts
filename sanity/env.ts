/**
 * The site runs without Sanity credentials: without a project ID the journal
 * falls back to the built-in posts and the Studio shows a setup panel.
 */
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const readToken = process.env.SANITY_API_TOKEN || "";
export const writeToken =
  process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN || "";
export const sanityConfigured = projectId.length > 0;
