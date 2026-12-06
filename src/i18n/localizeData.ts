import type { EventItem, GalleryPhoto, Partner } from "@/types";
import type { Translations } from "./types";

/** Overlay the translated copy for an event; falls back to the source (English) text. */
export function localizeEvent(event: EventItem, t: Translations): EventItem {
  const o = t.data.events[event.slug];
  if (!o) return event;
  return {
    ...event,
    title: o.title ?? event.title,
    summary: o.summary ?? event.summary,
    description: o.description ?? event.description,
    location: o.location ?? event.location,
    room: event.room ? (o.room ?? event.room) : event.room,
    agenda: event.agenda?.map((item, i) => ({
      ...item,
      time: o.agenda?.[i]?.time ?? item.time,
      title: o.agenda?.[i]?.title ?? item.title,
    })),
    prerequisites: event.prerequisites?.map((p, i) => o.prerequisites?.[i] ?? p),
    speakers: event.speakers?.map((s, i) => ({
      ...s,
      role: o.speakers?.[i]?.role ?? s.role,
      organization: o.speakers?.[i]?.organization ?? s.organization,
    })),
  };
}

export function localizePartner(partner: Partner, t: Translations): Partner {
  const o = t.data.partners[partner.id];
  return o ? { ...partner, ...o } : partner;
}

export function localizeModel<T extends { id: string; title: string; description: string }>(
  model: T,
  t: Translations,
): T {
  const o = t.data.collaboration[model.id];
  return o ? { ...model, ...o } : model;
}

export function localizeGalleryPhoto(photo: GalleryPhoto, t: Translations): GalleryPhoto {
  const o = t.data.gallery[photo.id];
  return o ? { ...photo, ...o } : photo;
}
