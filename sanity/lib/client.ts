import { createClient, type SanityClient } from "next-sanity";
import {
  apiVersion,
  dataset,
  projectId,
  readToken,
  sanityConfigured,
  writeToken,
} from "../env";

/** Returns a client, or null when the project has not been configured. */
export function getSanityClient({ draft = false } = {}): SanityClient | null {
  if (!sanityConfigured) return null;
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: draft ? false : !readToken,
    token: draft ? readToken : undefined,
    perspective: draft ? "previewDrafts" : "published",
    stega: draft ? { enabled: true, studioUrl: "/studio" } : false,
  });
}

/** Server-only write client for enquiry and review submissions. */
export function getSanityWriteClient(): SanityClient | null {
  if (!sanityConfigured || !writeToken) return null;
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token: writeToken,
    perspective: "published",
  });
}
