import { z } from "zod";

export const studentSchema = z.object({
  studentId: z.string().trim().min(1, "Student ID is required"),
  fullName: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number is too short")
    .max(20, "Phone number is too long"),
  gender: z.enum(["Male", "Female", "Other"]),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  address: z.string().trim().min(3, "Address is required"),
  course: z.string().min(1, "Please select a course"),
  status: z.enum(["Active", "Inactive"]),
});

export type StudentSchemaValues = z.infer<typeof studentSchema>;
