import { z } from "zod";

export const PROJECT_TYPES = [
  "Exhibition Stall Design & 3D Visualization",
  "Exhibition Stall Fabrication",
  "Custom Stall Structures & Production",
  "Booth Setup & Installation",
  "Event Production & Execution",
  "Complete Turnkey Exhibition Solution",
] as const;

export const BUDGET_RANGES = [
  "Under $15,000",
  "$15,000 – $35,000",
  "$35,000 – $75,000",
  "$75,000 – $150,000",
  "$150,000+",
  "To Be Discussed",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be under 120 characters."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(140, "Company name must be under 140 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact phone number.")
    .max(24, "Phone number is too long.")
    .regex(
      /^[+\d\s().-]{7,24}$/,
      "Phone number may only contain digits, spaces, +, -, or parentheses."
    ),
  projectType: z.string().trim().min(1, "Please select a project scope."),
  eventName: z
    .string()
    .trim()
    .min(2, "Please provide the exhibition or event name.")
    .max(160, "Event name must be under 160 characters."),
  eventDate: z
    .string()
    .trim()
    .min(1, "Please provide an expected event date or timeframe."),
  boothSize: z
    .string()
    .trim()
    .min(2, "Please specify your estimated booth dimensions or footprint.")
    .max(80, "Booth size must be under 80 characters."),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please enter the city, venue, or country.")
    .max(140, "Project location must be under 140 characters."),
  estimatedBudget: z
    .string()
    .trim()
    .min(1, "Please select an estimated budget range."),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share a brief overview of your spatial goals (at least 20 characters).")
    .max(3000, "Description must be under 3000 characters."),
  // Anti-spam honeypot & timing token
  website: z.string().max(0, "Invalid submission.").optional(),
  formRenderedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
