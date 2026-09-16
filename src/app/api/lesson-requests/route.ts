import { NextResponse } from "next/server";
import { createLessonRequest } from "@/lib/db";
import { lessonRequestSchema } from "@/lib/lesson-request-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = lessonRequestSchema.safeParse(body);
    if (!parsed.success)
      return NextResponse.json(
        {
          error: "Please correct the highlighted fields.",
          fields: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );

    if (!process.env.DATABASE_URL)
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 503 },
      );

    const reference = await createLessonRequest({
      learnerName: parsed.data.learnerName,
      studentType: parsed.data.studentType,
      gradeLevel: parsed.data.gradeLevel,
      subject: parsed.data.subject,
      learningGoal: parsed.data.learningGoal,
      preferredTimes: parsed.data.preferredTimes,
      contactName: parsed.data.contactName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      privacyAcceptedAt: new Date(),
    });

    return NextResponse.json({ reference });
  } catch (error) {
    console.error(
      "Lesson request submission failed",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      {
        error:
          "Your request could not be sent. Please try again or contact WanoTuts directly.",
      },
      { status: 500 },
    );
  }
}
