import Link from "next/link";
import { SA_TUITION_PRICING } from "@/lib/tuition-pricing";
import { SOUTH_AFRICAN_SUBJECTS } from "@/lib/tuition-subjects";

export const metadata = { title: "Pricing | Kutlwano Tutoring" };

export default function Pricing() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <div className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-accent mb-4 text-center">
        Pricing
      </div>
      <h1 className="font-display font-bold text-3xl md:text-[40px] leading-tight mb-14 text-center">
        Simple, transparent pricing.
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* International */}
        <div className="border border-line rounded-md p-6 flex flex-col">
          <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-accent mb-3">
            International Students
          </div>
          <div className="font-display font-bold text-4xl mb-1">
            $25
            <span className="text-lg font-sans font-medium text-text-muted">
              /hour
            </span>
          </div>
          <p className="text-sm text-text-muted mb-6">Billed per lesson</p>
          <ul className="space-y-2.5 text-[15px] text-text-muted mb-8">
            <li>— Personalised learning</li>
            <li>— Language practice</li>
            <li>— Grammar &amp; spellcheck</li>
            <li>— Language coaching</li>
          </ul>
          <Link
            href="/contact#book"
            className="mt-auto block text-center font-semibold text-sm px-6 py-3 rounded-sm border-[1.5px] border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            Book a Lesson
          </Link>
        </div>

        {/* SA Grades 1–3 */}
        <div className="border-2 border-primary rounded-md p-6 flex flex-col">
          <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-accent mb-3">
            South African Students · Grades 1–3
          </div>
          <div className="font-display font-bold text-4xl mb-1">
            R{SA_TUITION_PRICING.grades1To3}
            <span className="text-lg font-sans font-medium text-text-muted">
              /month
            </span>
          </div>
          <p className="text-sm text-text-muted mb-6">
            All four subjects: {SOUTH_AFRICAN_SUBJECTS.grades1To3.join(", ")}.
          </p>
          <Link
            href="/contact#book"
            className="mt-auto block text-center font-semibold text-sm px-6 py-3 rounded-sm bg-primary text-white hover:bg-accent transition-colors"
          >
            Book a Lesson
          </Link>
        </div>

        {/* SA Grades 4–7 */}
        <div className="border border-line rounded-md p-6 flex flex-col">
          <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-accent mb-3">
            South African Students · Grades 4–7
          </div>
          <div className="font-display font-bold text-4xl mb-1">
            R{SA_TUITION_PRICING.grades4To12}
            <span className="text-lg font-sans font-medium text-text-muted">
              /subject/month
            </span>
          </div>
          <p className="text-sm text-text-muted mb-6">All subjects.</p>
          <Link
            href="/contact#book"
            className="mt-auto block text-center font-semibold text-sm px-6 py-3 rounded-sm border-[1.5px] border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            Book a Lesson
          </Link>
        </div>

        {/* SA Grades 8–12 */}
        <div className="border border-line rounded-md p-6 flex flex-col">
          <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-accent mb-3">
            South African Students · Grades 8–12
          </div>
          <div className="font-display font-bold text-4xl mb-1">
            R{SA_TUITION_PRICING.grades4To12}
            <span className="text-lg font-sans font-medium text-text-muted">
              /subject/month
            </span>
          </div>
          <ul className="text-sm text-text-muted mb-6 space-y-1">
            {SOUTH_AFRICAN_SUBJECTS.grades8To12.map((subject) => (
              <li key={subject}>— {subject}</li>
            ))}
          </ul>
          <Link
            href="/contact#book"
            className="mt-auto block text-center font-semibold text-sm px-6 py-3 rounded-sm border-[1.5px] border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            Book a Lesson
          </Link>
        </div>
      </div>
    </section>
  );
}
