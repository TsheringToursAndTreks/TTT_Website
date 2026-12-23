"use client";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { enquiryLinks, isTourSlug, TOURS, type TourSlug } from "@/lib/enquiry";
import { SOCIAL } from "@/lib/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.073C24 5.446 18.627.073 12 .073S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  );
}

export default function ContactChannels({ tour }: { tour: TourSlug | null }) {
  const links = enquiryLinks(tour);
  const channels = [
    {
      name: "WhatsApp",
      handle: "+975 17115200",
      desc: "Fastest way to reach us. Chat directly with our Thimphu team, any time zone.",
      href: links.whatsapp,
      cta: "Chat on WhatsApp",
      icon: <WhatsAppIcon className="w-6 h-6" />,
      iconBg: "bg-green-50 text-green-700 border-green-100",
      button: "bg-green-700 hover:bg-green-800",
      extra: null,
    },
    {
      name: "Email Us",
      handle: "ttt.wangdi@gmail.com",
      desc: "Best for detailed itinerary requests and questions. We reply within 24 hours.",
      href: links.gmail,
      cta: "Open in Gmail",
      icon: <Mail size={24} strokeWidth={2} />,
      iconBg: "bg-red-50 text-red-600 border-red-100",
      button: "bg-red-600 hover:bg-red-700",
      extra: (
        <a
          href={links.mailto}
          className="text-gray-500 text-xs font-sans hover:text-brand-orange transition-colors underline underline-offset-2"
        >
          or open in your mail app
        </a>
      ),
    },
    {
      name: "Facebook",
      handle: "TTT Tshering Tours and Treks",
      desc: "Follow our journeys across Bhutan and send us a message on our page.",
      href: SOCIAL.facebook,
      cta: "Visit Our Page",
      icon: <FacebookIcon className="w-6 h-6" />,
      iconBg: "bg-blue-50 text-blue-600 border-blue-100",
      button: "bg-blue-600 hover:bg-blue-700",
      extra: null,
    },
  ];

  return (
    <div className="lg:sticky lg:top-28">
      <h2 className="font-display text-3xl font-bold text-brand-dark mb-1">
        Reach Out Directly
      </h2>
      <p className="text-gray-500 font-sans text-sm mb-7">
        No forms to fill. Message us on the platform you already use.
      </p>
      {tour && (
        <p className="border-l-2 border-brand-maroon bg-brand-maroon/5 px-4 py-3 mb-5 text-sm font-sans text-gray-600">
          You&apos;re asking about{" "}
          <strong className="text-brand-dark">{TOURS[tour]}</strong>. We&apos;ve
          added it to your WhatsApp and email message.
        </p>
      )}
      <div className="space-y-5">
        {channels.map((channel) => (
          <div
            key={channel.name}
            className="bg-white border border-brand-dark/15 hover:border-brand-maroon/40 transition-all duration-300 p-6"
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 border flex items-center justify-center shrink-0 ${channel.iconBg}`}
              >
                {channel.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-bold text-brand-dark">
                  {channel.name}
                </h3>
                <p className="text-brand-orange font-sans text-xs font-semibold mb-2 truncate">
                  {channel.handle}
                </p>
                <p className="text-gray-600 font-sans text-sm leading-relaxed mb-4">
                  {channel.desc}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-white px-5 py-2.5 font-sans font-bold text-sm transition-colors shadow-sm ${channel.button}`}
                  >
                    {channel.cta}
                    <ArrowUpRight size={15} />
                  </a>
                  {channel.extra}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Reads ?tour= in the browser so the contact page itself stays static. */
export function ContactChannelsFromUrl() {
  const tour = useSearchParams().get("tour");
  return <ContactChannels tour={isTourSlug(tour) ? tour : null} />;
}
