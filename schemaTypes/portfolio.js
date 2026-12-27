import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'portfolio',
  title: 'Portfolio Artwork',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Artwork Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year Created',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Medium / Short Story',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Main Cover Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Additional Photos (Angles / Close-ups)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'video',
      title: 'Short Video Clip (MP4, under 15MB)',
      type: 'file',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'videoUrl',
      title: 'YouTube / Vimeo Video Link (Optional, for longer videos)',
      type: 'url',
    }),
  ],
})