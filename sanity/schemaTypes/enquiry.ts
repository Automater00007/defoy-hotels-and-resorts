import { defineField, defineType } from "sanity";

export const enquiry = defineType({
  name: "enquiry",
  title: "Enquiry",
  type: "document",
  groups: [
    { name: "guest", title: "Guest", default: true },
    { name: "stay", title: "Stay" },
    { name: "admin", title: "Admin" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "guest",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "guest",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "interest",
      title: "Interested in",
      type: "string",
      group: "stay",
      options: {
        list: [
          "General enquiry",
          "Jade River Resort",
          "Twin Towers",
          "Still Season",
          "Amber Resort",
          "Group or event",
        ],
      },
    }),
    defineField({
      name: "dates",
      title: "Travel dates",
      type: "string",
      group: "stay",
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 5,
      group: "stay",
      validation: (rule) => rule.max(2000),
    }),
    defineField({
      name: "submittedAt",
      title: "Submitted at",
      type: "datetime",
      group: "admin",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "handled",
      title: "Handled",
      type: "boolean",
      group: "admin",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Newest first",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "interest", media: "email" },
  },
});
