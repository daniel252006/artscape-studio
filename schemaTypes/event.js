import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'event',
  title: 'Events & Exhibitions',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Event Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date (e.g. Jan 18, 2027)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Gallery / City',
      type: 'string',
    }),
    defineField({
      name: 'details',
      title: 'Details or Ticket Link',
      type: 'text',
      rows: 3,
    }),
  ],
})