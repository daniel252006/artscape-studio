import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'print',
  title: 'Shop Prints',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Print Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (numbers only, e.g. 1800)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dimensions',
      title: 'Size & Paper (e.g. A3 on 300gsm Matte)',
      type: 'string',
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
      title: 'Additional Product Photos (Room View / Texture)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'video',
      title: 'Short Product Video (MP4, under 15MB)',
      type: 'file',
      options: { accept: 'video/*' },
    }),
    defineField({
      name: 'razorpayUrl',
      title: 'Razorpay Payment Page Link',
      type: 'url',
      description: 'Paste the full https://pages.razorpay.com/... link here',
      validation: (Rule) => Rule.required().uri({ scheme: ['https'] }),
    }),
    defineField({
      name: 'inStock',
      title: 'Available to Buy?',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})