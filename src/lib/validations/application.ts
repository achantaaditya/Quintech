import { z } from 'zod';

export const applicationFormSchema = z.object({
  full_name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number must be less than 15 digits'),
  college: z
    .string()
    .min(2, 'College/University name is required')
    .max(200),
  education: z
    .string()
    .min(2, 'Education details are required')
    .max(200),
  department: z.string().min(1, 'Department is required'),
  technical_skills: z
    .string()
    .min(2, 'Please list your technical skills')
    .max(1000),
  position: z.string().min(1, 'Position is required'),
  linkedin_url: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  github_url: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  cover_letter: z
    .string()
    .max(5000, 'Cover letter must be less than 5000 characters')
    .optional(),
});

export type ApplicationFormData = z.infer<typeof applicationFormSchema>;

export const MAX_RESUME_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_RESUME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
