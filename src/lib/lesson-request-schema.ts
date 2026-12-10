import { z } from "zod";
import { FESTIVE_OFFER } from "./festive-offer";
import {
  getSouthAfricanGradeBand,
  SOUTH_AFRICAN_SUBJECTS,
} from "./tuition-subjects";

export const lessonRequestSchema = z
  .object({
    learnerName: z.string().trim().min(2).max(100),
    studentType: z.enum(["south_africa", "international"]),
    gradeLevel: z.string().trim().min(1).max(60),
    subject: z.string().trim().min(1).max(80),
    learningGoal: z.string().trim().max(1000).optional().default(""),
    preferredTimes: z.string().trim().min(3).max(300),
    contactName: z.string().trim().min(2).max(100),
    email: z.email().max(100),
    phone: z.string().trim().min(7).max(30),
    acceptPrivacy: z.literal(true),
  })
  .superRefine((data, context) => {
    if (data.studentType === "international") {
      const availableSubjects: readonly string[] = FESTIVE_OFFER.subjects;
      if (!availableSubjects.includes(data.subject)) {
        context.addIssue({
          code: "custom",
          path: ["subject"],
          message: "Choose an available subject.",
        });
      }
      return;
    }

    const gradeBand = getSouthAfricanGradeBand(data.gradeLevel);
    if (!gradeBand) {
      context.addIssue({
        code: "custom",
        path: ["gradeLevel"],
        message: "Enter a South African grade from 1 to 12.",
      });
      return;
    }

    let allowedSubjects: readonly string[] | null = null;
    if (gradeBand === "grades1To3") {
      allowedSubjects = SOUTH_AFRICAN_SUBJECTS.grades1To3;
    } else if (gradeBand === "grades8To12") {
      allowedSubjects = SOUTH_AFRICAN_SUBJECTS.grades8To12;
    }

    if (allowedSubjects && !allowedSubjects.includes(data.subject)) {
      context.addIssue({
        code: "custom",
        path: ["subject"],
        message: "Choose a subject offered for this grade range.",
      });
    }
  });
export type LessonRequestInput = z.infer<typeof lessonRequestSchema>;
