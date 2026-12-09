import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { ApproveReviewAction } from "./components/studio/ApproveReviewAction";
import { PreviewDraftAction } from "./components/studio/PreviewDraftAction";
import { dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "defoy-hotels-and-resorts",
  title: "Defoy Hotels & Resorts CMS",
  basePath: "/studio",
  projectId: projectId || "unconfigured",
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Enquiries")
              .child(
                S.documentList()
                  .title("Guest enquiries")
                  .filter('_type == "enquiry"')
                  .defaultOrdering([{ field: "submittedAt", direction: "desc" }]),
              ),
            S.listItem()
              .title("Reviews — pending")
              .child(
                S.documentList()
                  .title("Pending reviews")
                  .filter('_type == "review" && status == "pending"')
                  .defaultOrdering([{ field: "submittedAt", direction: "desc" }]),
              ),
            S.listItem()
              .title("Reviews — approved")
              .child(
                S.documentList()
                  .title("Approved reviews")
                  .filter('_type == "review" && status == "approved"')
                  .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
              ),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => item.getId?.() !== "review",
            ),
          ]),
    }),
    presentationTool({
      title: "Preview",
      previewUrl: {
        initial: async ({ client }) => {
          const slug = await client.fetch<string | null>(
            `*[_type == "post" && defined(slug.current)] | order(_updatedAt desc)[0].slug.current`,
          );
          return slug ? `/post/${slug}` : "/post";
        },
        previewMode: { enable: "/api/draft" },
      },
      resolve: {
        locations: {
          post: {
            select: { slug: "slug.current" },
            resolve: (value) =>
              value?.slug
                ? {
                    locations: [
                      { title: "Journal post", href: `/post/${value.slug}` },
                    ],
                  }
                : { message: "Add a slug to preview this post." },
          },
        },
      },
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
  document: {
    actions: (prev, { schemaType }) =>
      schemaType === "post"
        ? [PreviewDraftAction, ...prev]
        : schemaType === "review"
          ? [ApproveReviewAction, ...prev]
          : prev,
  },
});
