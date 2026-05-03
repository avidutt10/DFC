import type { Metadata } from "next";

import { ReservationForm } from "@/components/reservations/reservation-form";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your table at Diarch Food Court in Patna and receive confirmation from our team.",
};

export default function ReservationsPage() {
  return (
    <div className="space-y-10">
      <PageHero
        eyebrow="Reserve"
        title="Book Your Table"
        description="Choose your date and time preference, and our team will confirm your booking details promptly."
      />
      <ReservationForm />
    </div>
  );
}
