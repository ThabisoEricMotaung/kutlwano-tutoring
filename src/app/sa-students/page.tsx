import Link from "next/link";
import { SA_TUITION_PRICING } from "@/lib/tuition-pricing";
import { SOUTH_AFRICAN_SUBJECTS } from "@/lib/tuition-subjects";

export const metadata = { title: "SA Students Grades 1–12 | Kutlwano Tutoring" };

export default function SAStudents() {
  return (
    <section className="px-6 py-20 max-w-5xl mx-auto">
      <div className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-accent mb-4">
        South African Students · Grades 1–12
      </div>
      <h1 className="font-display font-bold text-3xl md:text-[40px] leading-tight mb-6">
        One-on-one lessons for Grades 1–12.
      </h1>
      <p className="text-[17px] leading-relaxed text-text-muted mb-10">
        Personalised tutoring for South African learners, with pricing based on
        grade range.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        <div className="bg-soft border border-line rounded-md p-7">
          <h2 className="font-sans font-semibold text-sm tracking-wide uppercase text-primary mb-3">
            Grades 1–3
          </h2>
          <p className="text-text font-semibold text-xl">
            R{SA_TUITION_PRICING.grades1To3} per month
          </p>
          <p className="text-sm text-text-muted mt-2">
            All four subjects: {SOUTH_AFRICAN_SUBJECTS.grades1To3.join(", ")}.
          </p>
        </div>
        <div className="bg-soft border border-line rounded-md p-7">
          <h2 className="font-sans font-semibold text-sm tracking-wide uppercase text-primary mb-3">
            Grades 4–7
          </h2>
          <p className="text-text font-semibold text-xl">
            R{SA_TUITION_PRICING.grades4To12} per subject, per month
          </p>
          <p className="text-sm text-text-muted mt-2">All subjects.</p>
        </div>
        <div className="bg-soft border border-line rounded-md p-7">
          <h2 className="font-sans font-semibold text-sm tracking-wide uppercase text-primary mb-3">
            Grades 8–12
          </h2>
          <p className="text-text font-semibold text-xl">
            R{SA_TUITION_PRICING.grades4To12} per subject, per month
          </p>
          <ul className="text-sm text-text-muted mt-3 space-y-1">
            {SOUTH_AFRICAN_SUBJECTS.grades8To12.map((subject) => (
              <li key={subject}>— {subject}</li>
            ))}
          </ul>
        </div>
      </div>
      <Link
        href="/contact#book"
        className="inline-block font-semibold text-sm px-6 py-3 rounded-sm bg-primary text-white hover:bg-accent transition-colors"
      >
        Book a Lesson
      </Link>
    </section>
  );
}
