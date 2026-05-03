import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/data/siteConfig";

export function ReservationForm() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-2xl border border-[var(--color-border)] bg-white p-6 sm:p-8">
        <h2 className="font-[var(--font-heading)] text-3xl text-[var(--color-charcoal)]">
          Reservation Request
        </h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Share your preferred date and party details, and our team will follow up to confirm your table.
        </p>

        <form action={siteConfig.reservationFormAction} method="POST" className="mt-6 space-y-4">
          <input type="hidden" name="_subject" value="New Reservation Request - Diarch Food Court" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_autoresponse" value="Thank you for choosing Diarch Food Court. Our team will confirm your reservation shortly." />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" placeholder="Your full name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input id="time" name="time" type="time" required />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="guests">Guests</Label>
              <Input id="guests" name="guests" type="number" min={1} max={12} placeholder="2" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+91 98xxxxxx" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Special requests</Label>
            <Textarea id="notes" name="notes" placeholder="Allergies, celebration notes, seating preferences..." />
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            Submit Request
          </Button>
        </form>
      </section>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-sand)] p-6">
          <h3 className="font-[var(--font-heading)] text-2xl text-[var(--color-charcoal)]">
            Booking Flow
          </h3>
          <ol className="mt-3 space-y-2 text-sm leading-7 text-[var(--color-muted)]">
            <li>1. Submit preferred date, time, and party size.</li>
            <li>2. Team confirms by email or phone within business hours.</li>
            <li>3. Receive final confirmation with seating details.</li>
          </ol>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          <AccordionItem value="large-party">
            <AccordionTrigger>Large Parties & Private Dining</AccordionTrigger>
            <AccordionContent>
              For parties over 8 guests or private bookings, email{" "}
              <a className="font-semibold text-[var(--color-charcoal)]" href="mailto:info@thearchrestaurant.in">
                info@thearchrestaurant.in
              </a>
              . We offer curated group menus and dedicated hosts.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="house-notes">
            <AccordionTrigger>House Notes</AccordionTrigger>
            <AccordionContent>
              {siteConfig.reservationNotes.join(" ")}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </aside>
    </div>
  );
}
