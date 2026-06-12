"use client";

import { FormEvent, useMemo, useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/data/siteConfig";

export function ReservationForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const whatsappUrl = useMemo(() => {
    const message = [
      "Hi Diarch Food Court, I want to reserve a table.",
      `Name: ${name || "Not shared"}`,
      `Date: ${date || "Not shared"}`,
      `Time: ${time || "Not shared"}`,
      `Guests: ${guests || "Not shared"}`,
      `Phone: ${phone || "Not shared"}`,
      `Special requests: ${notes || "None"}`,
    ].join("\n");

    return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
  }, [date, guests, name, notes, phone, time]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-2xl border border-[var(--color-border)] bg-[color:color-mix(in_oklab,var(--color-cream)_84%,white)] p-6 sm:p-8">
        <h2 className="font-[var(--font-heading)] text-3xl text-[var(--color-charcoal)]">
          Reservation Request
        </h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Share your preferred date and party details, then continue instantly on WhatsApp with our team.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your full name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 98xxxxxx"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                name="date"
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                name="time"
                type="time"
                required
                value={time}
                onChange={(event) => setTime(event.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests">Guests</Label>
            <Input
              id="guests"
              name="guests"
              type="number"
              min={1}
              max={20}
              placeholder="2"
              required
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Special requests</Label>
            <Textarea
              id="notes"
              name="notes"
              placeholder="Allergies, celebration notes, seating preferences..."
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            Continue on WhatsApp
          </Button>
        </form>
      </section>

      <aside className="space-y-4">
        <div className="rounded-[1.75rem] border border-[rgba(232,226,216,0.16)] bg-[linear-gradient(135deg,#060E1C,#112040)] p-6">
          <h3 className="font-[var(--font-heading)] text-2xl text-[var(--color-ivory)]">
            Booking Flow
          </h3>
          <ol className="mt-3 space-y-2 text-sm leading-7 text-[rgba(232,226,216,0.76)]">
            <li>1. Fill date, time, and guests.</li>
            <li>2. Tap continue to open WhatsApp message template.</li>
            <li>3. Team confirms your reservation quickly on chat or call.</li>
          </ol>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          <AccordionItem value="large-party">
            <AccordionTrigger>Large Parties and Private Dining</AccordionTrigger>
            <AccordionContent>
              For parties over 8 guests or private bookings, chat directly on WhatsApp at{" "}
              <a className="font-semibold text-[var(--color-charcoal)]" href={whatsappUrl} target="_blank" rel="noreferrer">
                +91 90607 94922
              </a>
              . We offer curated group menus and dedicated hosts.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="house-notes">
            <AccordionTrigger>House Notes</AccordionTrigger>
            <AccordionContent>{siteConfig.reservationNotes.join(" ")}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </aside>
    </div>
  );
}
