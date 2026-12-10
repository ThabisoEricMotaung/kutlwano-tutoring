import Link from "next/link";
import { ENROLMENT_CAMPAIGN } from "@/lib/enrolment-campaign";

export default function EnrolmentCampaign() {
  const campaign = ENROLMENT_CAMPAIGN;

  return (
    <section className="border-y border-primary/15 bg-primary px-6 py-10 text-white md:py-12">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-12">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
            Limited spaces available
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight md:text-[40px]">
            January {campaign.year} enrolments are now open.
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80 md:text-base">
            One-on-one, one-hour tutoring sessions are available face-to-face
            in Andeon, Pretoria, or online. Enrolments close on{" "}
            <strong className="font-semibold text-white">
              {campaign.closingDateLabel}
            </strong>
            .
          </p>
          <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Link
              href={campaign.ctaHref}
              className="inline-block rounded-sm bg-white px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Enrol for {campaign.year}
            </Link>
            <p className="text-sm font-semibold text-white">
              Payment secures your child&apos;s spot.
            </p>
          </div>
        </div>

        <div className="rounded-md border border-white/20 bg-white/10 p-5 backdrop-blur-sm md:p-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/65">
                Grades 1–3
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold">
                R{campaign.pricing.grades1To3}/month
              </dd>
              <dd className="mt-1 text-sm text-white/75">All four subjects</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/65">
                Grades 4–12
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold">
                R{campaign.pricing.grades4To12}/month
              </dd>
              <dd className="mt-1 text-sm text-white/75">Per subject</dd>
            </div>
          </dl>
          <p className="mt-5 border-t border-white/20 pt-4 text-xs leading-relaxed text-white/75">
            Important: submitting a lesson request is an enquiry only and does
            not secure a place. Your child&apos;s place is secured once payment is
            confirmed.
          </p>
        </div>
      </div>
    </section>
  );
}
