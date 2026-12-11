import { defineField, defineType } from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    // Required by @sanity/document-internationalization: stores the document's language
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL of the case study page (/work/<slug>). Falls back to the title if left empty.',
      options: { source: 'title', maxLength: 96 },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Web Development', value: 'Web Development' },
          { title: 'Mobile App', value: 'Mobile App' },
          { title: 'Software', value: 'Software' },
          { title: 'Web Design', value: 'Web Design' },
          { title: 'Data Visualization', value: 'Data Visualization' },
          { title: 'E-commerce', value: 'E-commerce' },
          { title: 'Other', value: 'Other' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Place',
      type: 'string',
      description: 'Where the client is, e.g. "Trondheim" or "Nuuk, Grønland"',
    }),
    defineField({
      name: 'launched',
      title: 'Launch date',
      type: 'date',
      options: { dateFormat: 'MMMM YYYY' },
    }),
    defineField({
      name: 'updates',
      title: 'Etterpå: work after launch',
      description: 'Dated log of what was changed, added or fixed after launch. Shown on the project card, newest first. Keep it honest and up to date.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'update',
          fields: [
            defineField({ name: 'date', title: 'Date', type: 'date', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'What happened', type: 'string', validation: (rule) => rule.required().max(120) }),
          ],
          preview: { select: { title: 'text', subtitle: 'date' } },
        },
      ],
    }),
    defineField({
      name: 'challenge',
      title: 'Case study: Challenge',
      type: 'text',
      rows: 3,
      description: 'What problem did the client have?',
    }),
    defineField({
      name: 'approach',
      title: 'Case study: Approach',
      type: 'text',
      rows: 4,
      description: 'What did we build, and how?',
    }),
    defineField({
      name: 'result',
      title: 'Case study: Result',
      type: 'text',
      rows: 3,
      description: 'Outcome for the client (time saved, simpler process, metrics…)',
    }),
    defineField({
      name: 'testimonial',
      title: 'Testimonial',
      type: 'object',
      fields: [
        defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 3 }),
        defineField({ name: 'author', title: 'Author', type: 'string' }),
        defineField({ name: 'source', title: 'Source', type: 'string', description: 'e.g. "Google review"' }),
      ],
    }),
    defineField({
      name: 'technologies',
      title: 'Technologies',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'website',
      title: 'Website URL',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'github',
      title: 'GitHub Repository URL',
      type: 'url',
      description: 'Link to the GitHub repository for this project',
    }),
    defineField({
      name: 'image',
      title: 'Project Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      description: 'Show this project on the homepage',
      initialValue: false,
    }),
    defineField({
      name: 'nordcode',
      title: 'Nordcode Project',
      type: 'boolean',
      description: 'Mark this project as done through Nordcode AS',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      category: 'category',
    },
    prepare(selection) {
      const { title, media, category } = selection
      return {
        title: title,
        subtitle: category,
        media: media,
      }
    },
  },
}) 