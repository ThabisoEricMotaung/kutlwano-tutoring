import { z } from "zod";
import { FESTIVE_OFFER } from "./festive-offer";

export const lessonRequestSchema = z.object({
  learnerName: z.string().trim().min(2).max(100),
  studentType: z.enum(["south_africa", "international"]),
  gradeLevel: z.string().trim().min(1).max(60),
  subject: z.enum(FESTIVE_OFFER.subjects),
  learningGoal: z.string().trim().max(1000).optional().default(""),
  preferredTimes: z.string().trim().min(3).max(300),
  contactName: z.string().trim().min(2).max(100),
  email: z.email().max(100),
  phone: z.string().trim().min(7).max(30),
  acceptPrivacy: z.literal(true),
});
export type LessonRequestInput = z.infer<typeof lessonRequestSchema>;
