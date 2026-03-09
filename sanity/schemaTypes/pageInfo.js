import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pageInfo',
  title: 'Page Info',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',  // Changed 'String' to 'string'
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',  // Updated title for clarity
      type: 'image',  // Changed 'Image' to 'image'
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'backgroundInformation',
      title: 'Background Information',  // Updated title for clarity
      type: 'string',  // Changed 'String' to 'string'
    }),
    defineField({
      name: 'profilePic',
      title: 'Profile Picture',  // Updated title for clarity
      type: 'image',  // Changed 'Image' to 'image'
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'phoneNumber',
      title: 'Phone Number',  // Updated title for clarity
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
    }),
    defineField({
      name: 'socials',
      title: 'Socials',
      type: 'array',
      of: [{ type: 'reference', to: { type: 'social' } }],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'heroImage',
    },
  },
})
