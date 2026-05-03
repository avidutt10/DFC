import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="space-y-8">
      <Reveal>
        <SectionHeading
          eyebrow="Guest Voices"
          title="Loved by Locals and Visitors"
          description="A few words from diners who celebrate with us often."
        />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.author} delay={index * 0.05}>
            <Card className="h-full bg-white">
              <CardContent className="space-y-5 p-6">
                <p className="text-sm leading-7 text-[var(--color-muted)]">
                  “{testimonial.quote}”
                </p>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-charcoal)]">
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
