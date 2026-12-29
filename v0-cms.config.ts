import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const locationSchema = z.object({
  city: z.string().default(''),
  phone: z.string().default(''),
  address: z.string().default(''),
})

export default defineConfig({
  collections: {
    resources: defineCollection({
      label: 'Community directory',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        kind: z.enum(['resource', 'mcdc-location']).default('resource'),
        category: z.string().default(''),
        address: fields.textarea().default(''),
        phone: z.string().default(''),
        info: fields.textarea().default(''),
        link: z.string().optional(),
        website: z.string().optional(),
        secondaryWebsite: z.string().optional(),
        hours: fields.textarea().optional(),
        officeAddress: fields.textarea().optional(),
        officeHours: fields.textarea().optional(),
        officePhone: z.string().optional(),
        officeWebsite: z.string().optional(),
        officeDescription: fields.textarea().optional(),
        locations: z.array(locationSchema).default([]),
        status: z.enum(['published', 'draft']).default('published'),
      }),
    }),
    peerGroups: defineCollection({
      label: 'Peer support groups',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        category: z.string().min(1),
        categoryOrder: z.number().default(0),
        displayOrder: z.number().default(0),
        description: fields.textarea(),
        website: fields.url().optional(),
        meetingUrl: fields.url().optional(),
        status: z.enum(['published', 'draft']).default('published'),
      }),
    }),
    naloxoneLocations: defineCollection({
      label: 'Naloxone pickup locations',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        address: fields.textarea(),
        phone: z.string().optional(),
        hours: fields.textarea(),
        details: fields.textarea(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        status: z.enum(['published', 'draft']).default('published'),
      }),
    }),
    events: defineCollection({
      label: 'Published community events',
      body: true,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        date: fields.date(),
        endDate: fields.date().optional(),
        location: z.string().optional(),
        address: z.string().optional(),
        website: fields.url().optional(),
        status: z.enum(['published', 'draft']).default('published'),
        tags: fields.tags(),
      }),
    }),
  },
})
