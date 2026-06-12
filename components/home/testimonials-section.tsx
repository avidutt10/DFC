import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="space-y-8 rounded-[2rem] bg-[var(--color-surface)] px-6 py-10 text-[var(--color-ivory)] sm:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Guest Voices"
          title="Loved by Locals and Visitors"
          description="A few words from diners who celebrate with us often."
          className="[&_h2]:text-[var(--color-ivory)] [&_p:last-child]:text-[rgba(232,226,216,0.76)]"
        />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.author} delay={index * 0.1} y={30}>
            <Card className="h-full border-[rgba(232,226,216,0.1)] bg-[rgba(248,245,240,0.06)]">
              <CardContent className="space-y-5 p-6">
                <p className="text-sm leading-7 text-[rgba(232,226,216,0.78)]">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-ivory)]">
                    {testimonial.author}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-clay)]">
                    {testimonial.context}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
