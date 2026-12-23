import type { Metadata } from "next";
import BookingFlow from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Book Your Consultation | Kulungile – It Is Well Dietitians",
  description:
    "Request a nutrition consultation with Kulungile – It Is Well Dietitians. Choose your consultation, format and preferred date.",
};

export default function BookingPage() {
  return (
    <main className="overflow-x-clip bg-mist py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <header className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-leaf">Booking</p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl">
            Book Your Consultation
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-forest/80 sm:text-lg">
            Taking the first step towards better nutrition starts with a
            conversation. Choose your preferred consultation arrangements and
            let us help you begin your journey.
          </p>
        </header>
        <div className="mt-10 sm:mt-12">
          <BookingFlow />
        </div>
      </div>
    </main>
  );
}