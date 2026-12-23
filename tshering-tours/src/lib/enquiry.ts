import { SOCIAL } from "@/lib/site";

const EMAIL = "ttt.wangdi@gmail.com";

/* Slugs accepted in /contact?tour=... Anything else is ignored, so a link
   can never put arbitrary text into the pre-filled message. */
export const TOURS = {
  cultural: "Cultural Tours",
  trekking: "Trekking",
  nature: "Nature Tours",
  cycling: "Cycling Tours",
} as const;

export type TourSlug = keyof typeof TOURS;

export function isTourSlug(value: string | null): value is TourSlug {
  return value !== null && Object.hasOwn(TOURS, value);
}

export function enquiryLinks(tour: TourSlug | null) {
  const name = tour ? TOURS[tour] : null;
  const subject = encodeURIComponent(
    name ? `Bhutan Trip Inquiry: ${name}` : "Bhutan Trip Inquiry",
  );
  const message = encodeURIComponent(
    name
      ? `Hello TTT Tshering Tours! I'd like to plan a trip to Bhutan. I'm interested in: ${name}.`
      : "Hello TTT Tshering Tours! I'd like to plan a trip to Bhutan.",
  );
  return {
    whatsapp: `${SOCIAL.whatsapp}?text=${message}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${message}`,
    mailto: `mailto:${EMAIL}?subject=${subject}&body=${message}`,
  };
}
