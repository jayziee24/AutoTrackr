import { z } from 'zod'

// Application status enum
export const applicationStatusSchema = z.enum(['applied', 'interviewing', 'offered', 'rejected'])

// Base application schema
export const applicationSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  company: z.string().min(1, 'Company is required').max(200, 'Company name is too long'),
  url: z
    .string()
    .url('Invalid URL')
    .optional()
    .or(z.literal(''))
    .transform((val) => (val === '' ? undefined : val)),
  dateApplied: z.string().datetime().optional(),
  status: applicationStatusSchema,
  notes: z
    .string()
    .max(1000, 'Notes are too long')
    .optional()
    .or(z.literal(''))
    .transform((val) => (val === '' ? undefined : val)),
})

// Schema for creating a new application
export const createApplicationSchema = applicationSchema.extend({
  dateApplied: z.string().datetime().optional(),
})

// Schema for updating an application (all fields optional except id)
export const updateApplicationSchema = applicationSchema.partial().extend({
  id: z.string().uuid('Invalid application ID'),
})

// Type exports
export type ApplicationStatus = z.infer<typeof applicationStatusSchema>
export type Application = z.infer<typeof applicationSchema> & {
  id: string
  userId: string
  createdAt: string
  updatedAt: string
}
export type CreateApplicationInput = z.infer<typeof createApplicationSchema>
export type UpdateApplicationInput = z.infer<typeof updateApplicationSchema>

