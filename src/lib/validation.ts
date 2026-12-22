import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,18}$/, "Please enter a valid phone number."),
  enquiryType: z.enum([
    "general",
    "project",
    "site-visit",
    "brochure-request",
    "commercial",
    "jv-contracting",
  ]),
  projectName: z.string().trim().max(120).optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, {
    message: "Please confirm consent so our team may respond to your enquiry.",
  }),
  // Hidden attribution & spam protection fields
  pageUrl: z.string().trim().max(500).optional(),
  referrer: z.string().trim().max(500).optional(),
  utmSource: z.string().trim().max(150).optional(),
  utmMedium: z.string().trim().max(150).optional(),
  utmCampaign: z.string().trim().max(150).optional(),
  submittedAt: z.string().trim().max(60).optional(),
  companyWebsite: z.string().max(0, "Spam detected.").optional(), // Honeypot
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const careerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,18}$/, "Please enter a valid phone number."),
  position: z.string().trim().min(2, "Please specify the position.").max(120),
  experience: z.string().trim().min(1, "Please enter your years of experience.").max(40),
  expectedCtc: z.string().trim().min(1, "Please share expected CTC or 'Negotiable'.").max(60),
  note: z.string().trim().max(1500).optional(),
  consent: z.literal(true, {
    message: "Please confirm consent to process your application.",
  }),
  pageUrl: z.string().trim().max(500).optional(),
  companyWebsite: z.string().max(0, "Spam detected.").optional(),
});

export type CareerInput = z.infer<typeof careerSchema>;
