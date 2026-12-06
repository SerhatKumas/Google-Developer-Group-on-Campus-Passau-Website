import { Metadata } from "next";
import { getEvents } from "@/services";
import { EventsView } from "@/components/events/EventsView";

export const metadata: Metadata = {
  title: "Events & Workshops",
  description:
    "Explore upcoming hackathons, AI workshops, Google Munich tech trips, and interdisciplinary GDPR clinics hosted by GDG on Campus Passau.",
};

export const revalidate = 60;

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="py-12 sm:py-18 bg-white dark:bg-[#121316]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filterable Events Grid */}
        <EventsView events={events} />
      </div>
    </div>
  );
}
