import { z } from "zod";

/**
 * Zod validation schema for Customer Form (Add / Edit)
 */
export const customerSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters" }),
  email: z
    .string()
    .min(1, { message: "Email address is required" })
    .email({ message: "Invalid email address format" }),
  phone: z
    .string()
    .min(7, { message: "Phone number must be at least 7 characters" }),
  company: z
    .string()
    .min(2, { message: "Company name must be at least 2 characters" }),
  status: z.enum(["active", "inactive"]),
  lastContact: z
    .string()
    .min(1, { message: "Last contact date is required" }),
  value: z
    .number()
    .min(0, { message: "Value must be a positive number" })
    .optional(),
  notes: z.string().optional(),
});

export type CustomerFormData = z.infer<typeof customerSchema>;
