import { defineArrayMember, defineField, defineType } from "sanity"

const verifiedField = defineField({
  name: "verified",
  title: "Verified for public display",
  type: "boolean",
  description: "Enable only after confirming this content is accurate and approved for publication.",
  initialValue: false,
})

const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({ name: "alt", title: "Alternative text", type: "string", validation: (rule) => rule.required() }),
    ],
  })

const projectEntry = defineArrayMember({
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text" }),
    imageWithAlt("image", "Project image"),
  ],
})

export const schemaTypes = [
  defineType({
    name: "property",
    title: "Property",
    type: "document",
    fields: [
      defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
      verifiedField,
      defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
      defineField({ name: "propertyType", title: "Property type", type: "string", options: { list: ["plot", "house", "villa", "apartment", "commercial"] } }),
      defineField({ name: "type", title: "Legacy property type", type: "string", hidden: true }),
      defineField({ name: "listingType", title: "Listing type", type: "string", options: { list: ["sale", "rent"] } }),
      defineField({ name: "status", title: "Legacy status", type: "string" }),
      defineField({ name: "availability", title: "Availability", type: "string", options: { list: ["available", "reserved", "sold", "rented"] } }),
      defineField({ name: "price", title: "Price (INR)", type: "number", validation: (rule) => rule.min(0) }),
      defineField({ name: "location", title: "Location", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "address", title: "Display address", type: "text", rows: 2 }),
      defineField({ name: "description", title: "Description", type: "text", rows: 5 }),
      defineField({ name: "bedrooms", title: "Bedrooms", type: "number", validation: (rule) => rule.min(0).integer() }),
      defineField({ name: "bathrooms", title: "Bathrooms", type: "number", validation: (rule) => rule.min(0).integer() }),
      defineField({ name: "area", title: "Legacy area", type: "number", hidden: true }),
      defineField({ name: "landArea", title: "Land area", type: "number", validation: (rule) => rule.min(0) }),
      defineField({ name: "builtUpArea", title: "Built-up area", type: "number", validation: (rule) => rule.min(0) }),
      defineField({ name: "areaUnit", title: "Area unit", type: "string", initialValue: "sq ft" }),
      defineField({ name: "amenities", title: "Amenities", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
      defineField({
        name: "images",
        title: "Images",
        type: "array",
        of: [{
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alternative text", type: "string" })],
        }],
      }),
      defineField({
        name: "floorPlans",
        title: "Floor plans",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "file", title: "Floor plan file", type: "file" }),
          ],
        }],
      }),
      defineField({ name: "reraNumber", title: "RERA number", type: "string" }),
      defineField({ name: "reraVerified", title: "RERA details verified", type: "boolean", initialValue: false }),
      defineField({ name: "latitude", title: "Latitude", type: "number" }),
      defineField({ name: "longitude", title: "Longitude", type: "number" }),
      defineField({ name: "videoUrl", title: "Property video URL", type: "url" }),
    ],
    preview: { select: { title: "title", subtitle: "location", media: "images.0" } },
  }),
  defineType({
    name: "testimonal",
    title: "Testimonial",
    type: "document",
    fields: [
      defineField({ name: "approved", title: "Approved for public display", type: "boolean", initialValue: false }),
      defineField({ name: "name", title: "Customer name", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "description", title: "Genuine testimonial", type: "text", validation: (rule) => rule.required() }),
      defineField({ name: "rating", title: "Rating", type: "number", validation: (rule) => rule.min(1).max(5).integer() }),
      defineField({ name: "role", title: "Customer descriptor", type: "string" }),
      defineField({ name: "propertyAssociation", title: "Property or project", type: "string" }),
      imageWithAlt("image", "Approved customer photograph"),
    ],
  }),
  defineType({
    name: "galleryPage",
    title: "Legacy Gallery Page",
    type: "document",
    fields: [
      verifiedField,
      defineField({ name: "allProjectsLabel", title: "All projects label", type: "string", initialValue: "All Projects" }),
      defineField({ name: "ongoingProjectsLabel", title: "Ongoing projects label", type: "string", initialValue: "Ongoing Projects" }),
      defineField({ name: "completedProjectsLabel", title: "Completed projects label", type: "string", initialValue: "Completed Projects" }),
      defineField({ name: "ongoingProjects", title: "Ongoing projects", type: "array", of: [projectEntry] }),
      defineField({ name: "completedProjects", title: "Completed projects", type: "array", of: [projectEntry] }),
    ],
  }),
  defineType({
    name: "aboutTeamSection",
    title: "About Team Section",
    type: "document",
    fields: [
      ...["badge", "title", "description", "memberBadge", "viewProfileLabel", "connectLabel", "ctaLabel"].map((name) =>
        defineField({ name, title: name.replace(/([A-Z])/g, " $1"), type: "text" }),
      ),
      defineField({
        name: "members",
        title: "Team members",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "role", title: "Role", type: "string" }),
            defineField({ name: "bio", title: "Bio", type: "text" }),
            imageWithAlt("image", "Photograph"),
            ...["email", "phone", "instagram", "x", "facebook", "linkedin"].map((name) => defineField({ name, title: name, type: "string" })),
          ],
        }],
      }),
    ],
  }),
  defineType({
    name: "partnersSection",
    title: "Partners Section",
    type: "document",
    fields: [
      defineField({ name: "title", title: "Title", type: "string" }),
      defineField({ name: "subtitle", title: "Subtitle", type: "text" }),
      defineField({
        name: "partners",
        title: "Partners",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "website", title: "Website", type: "url" }),
            imageWithAlt("logo", "Logo"),
          ],
        }],
      }),
    ],
  }),
  defineType({
    name: "contactPage",
    title: "Contact Page",
    type: "document",
    fields: [
      defineField({
        name: "contactCards",
        title: "Contact cards",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "type", title: "Type", type: "string", options: { list: ["office", "phone", "email", "hours"] }, validation: (rule) => rule.required() }),
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "details", title: "Details", type: "array", of: [{ type: "string" }] }),
            defineField({ name: "actionLabel", title: "Action label", type: "string" }),
            defineField({ name: "actionLink", title: "Action link", type: "string" }),
            defineField({ name: "embedUrl", title: "Map embed URL", type: "url" }),
          ],
        }],
      }),
      defineField({
        name: "faqs",
        title: "FAQs",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "question", title: "Question", type: "string" }),
            defineField({ name: "answer", title: "Answer", type: "text" }),
          ],
        }],
      }),
    ],
  }),
  defineType({
    name: "siteSettings",
    title: "Site Settings",
    type: "document",
    fields: [
      defineField({ name: "title", title: "Site title", type: "string" }),
      defineField({ name: "brandDescription", title: "Brand description", type: "text" }),
      imageWithAlt("logo", "Official logo"),
      imageWithAlt("propertiesHeroImage", "Properties page hero image"),
      imageWithAlt("servicesHeroImage", "Services page hero image"),
      imageWithAlt("galleryHeroImage", "Our Work / Gallery page hero image"),
      imageWithAlt("contactHeroImage", "Contact page hero image"),
      defineField({ name: "socialLinks", title: "Social links", type: "array", of: [{ type: "object", fields: [defineField({ name: "label", type: "string", title: "Label" }), defineField({ name: "url", type: "url", title: "URL" })] }] }),
    ],
  }),
  defineType({
    name: "homePage",
    title: "Homepage",
    type: "document",
    fields: [
      defineField({ name: "heroEyebrow", title: "Hero eyebrow", type: "string" }),
      defineField({ name: "heroHeadline", title: "Hero headline", type: "text", rows: 3 }),
      defineField({ name: "heroDescription", title: "Hero description", type: "text" }),
      imageWithAlt("heroImage", "Hero morning image"),
      imageWithAlt("heroNightImage", "Hero night image"),
      defineField({ name: "heroVideoUrl", title: "Approved hero video URL", type: "url" }),
      defineField({ name: "introTitle", title: "Introduction title", type: "string" }),
      defineField({ name: "introBody", title: "Introduction body", type: "text" }),
      imageWithAlt("introImage", "Introduction image"),
      defineField({
        name: "architecturalViews",
        title: "Architectural visualisation views",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "label", title: "View label", type: "string", validation: (rule) => rule.required() }),
            imageWithAlt("image", "View image"),
          ],
        }],
      }),
      defineField({ name: "journeyTitle", title: "Journey title", type: "string" }),
      defineField({ name: "journeyBody", title: "Journey body", type: "text" }),
    ],
  }),
  defineType({
    name: "aboutPage",
    title: "About Page",
    type: "document",
    fields: [
      defineField({ name: "heroTitle", title: "Hero title", type: "string" }),
      defineField({ name: "heroDescription", title: "Hero description", type: "text" }),
      imageWithAlt("heroImage", "Hero background image"),
      defineField({ name: "storyTitle", title: "Story title", type: "string" }),
      defineField({ name: "storyBody", title: "Story body", type: "text" }),
      imageWithAlt("storyImage", "Our journey section image"),
      defineField({ name: "mission", title: "Mission", type: "text" }),
      defineField({ name: "vision", title: "Vision", type: "text" }),
      defineField({ name: "values", title: "Values", type: "array", of: [{ type: "object", fields: [defineField({ name: "title", type: "string", title: "Title" }), defineField({ name: "description", type: "text", title: "Description" })] }] }),
      defineField({ name: "milestones", title: "Verified milestones", type: "array", of: [{ type: "object", fields: [defineField({ name: "year", type: "string", title: "Year" }), defineField({ name: "title", type: "string", title: "Title" }), defineField({ name: "description", type: "text", title: "Description" }), verifiedField] }] }),
    ],
  }),
  defineType({
    name: "service",
    title: "Service",
    type: "document",
    fields: [
      verifiedField,
      defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
      defineField({ name: "heading", title: "Heading", type: "string" }),
      defineField({ name: "description", title: "Short description", type: "text" }),
      defineField({ name: "detail", title: "Detailed description", type: "text" }),
      defineField({ name: "features", title: "Features", type: "array", of: [{ type: "string" }] }),
      defineField({ name: "icon", title: "Icon key", type: "string", options: { list: ["layout", "approval", "home", "loan", "construction", "estimate", "plot", "patta"] } }),
      imageWithAlt("image", "Illustrative image"),
      defineField({ name: "order", title: "Display order", type: "number" }),
    ],
  }),
  defineType({
    name: "project",
    title: "Project",
    type: "document",
    fields: [
      verifiedField,
      defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
      defineField({ name: "category", title: "Category", type: "string", options: { list: ["ongoing", "completed", "construction-progress", "architecture", "interiors"] } }),
      defineField({ name: "location", title: "Location", type: "string" }),
      defineField({ name: "description", title: "Description", type: "text" }),
      imageWithAlt("coverImage", "Cover image"),
      defineField({ name: "gallery", title: "Gallery", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alternative text", type: "string" })] }] }),
      defineField({ name: "statusUpdate", title: "Progress update", type: "text" }),
      defineField({ name: "videoUrl", title: "Walkthrough video URL", type: "url" }),
      defineField({ name: "property", title: "Related property", type: "reference", to: [{ type: "property" }] }),
    ],
  }),
  defineType({
    name: "masterplan",
    title: "Masterplan",
    type: "document",
    fields: [
      verifiedField,
      defineField({ name: "title", title: "Project title", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "project", title: "Project", type: "reference", to: [{ type: "project" }] }),
      defineField({ name: "isDemo", title: "Demonstration only", type: "boolean", initialValue: false }),
      defineField({ name: "mapWidth", title: "Map coordinate width", type: "number", initialValue: 1000 }),
      defineField({ name: "mapHeight", title: "Map coordinate height", type: "number", initialValue: 650 }),
      defineField({
        name: "plots",
        title: "Plots",
        type: "array",
        of: [{
          type: "object",
          fields: [
            defineField({ name: "plotNumber", title: "Plot number", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "area", title: "Area (sq ft)", type: "number" }),
            defineField({ name: "facing", title: "Facing", type: "string" }),
            defineField({ name: "price", title: "Price (INR)", type: "number" }),
            defineField({ name: "availability", title: "Availability", type: "string", options: { list: ["available", "reserved", "sold"] } }),
            defineField({ name: "points", title: "Boundary points", type: "array", of: [{ type: "object", fields: [defineField({ name: "x", title: "X", type: "number" }), defineField({ name: "y", title: "Y", type: "number" })] }] }),
          ],
        }],
      }),
    ],
  }),
  defineType({
    name: "legalPage",
    title: "Legal Page",
    type: "document",
    fields: [
      defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
      defineField({ name: "updatedAt", title: "Last reviewed date", type: "date" }),
      defineField({ name: "body", title: "Approved legal content", type: "text", rows: 20 }),
    ],
  }),
]
