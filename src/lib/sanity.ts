
import { createClient } from "@sanity/client";

export const sanityClient = createClient({
    projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
    dataset: "production",
    apiVersion: "2026-03-01",
    useCdn: true,
    perspective: "published",
});