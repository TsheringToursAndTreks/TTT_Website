import { Suspense } from "react";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import ContactChannels, {
  ContactChannelsFromUrl,
} from "@/components/ContactChannels";
import FadeUp from "@/components/FadeUp";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us | TTT Tshering Tours and Treks",
  description:
    "Reach TTT Tshering Tours and Treks in Thimphu, Bhutan by email, WhatsApp, or Facebook. Call +975 17115200 or email ttt.wangdi@gmail.com.",
  path: "/contact",
});

const contactItems = [
  {
    icon: <Phone size={20} className="text-brand-orange" />,
    label: "Phone",
    content: (
      <div>
        <a
          href="tel:+97517115200"
          className="text-brand-dark font-semibold font-sans hover:text-brand-orange transition-colors"
        >
          +975 17115200
        </a>
        <p className="text-gray-500 text-xs font-sans mt-0.5">
          Office: +975 2 365044 · Fax: +975 2 365247
        </p>
      </div>
    ),
  },
  {
    icon: <Mail size={20} className="text-brand-orange" />,
    label: "Email",
    content: (
      <div>
        <a
          href="mailto:ttt.wangdi@gmail.com"
          className="text-brand-dark font-semibold font-sans hover:text-brand-orange transition-colors block"
        >
          ttt.wangdi@gmail.com
        </a>
        <a
          href="mailto:info@tsheringtours.com"
          className="text-brand-dark font-semibold font-sans hover:text-brand-orange transition-colors block"
        >
          info@tsheringtours.com
        </a>
      </div>
    ),
  },
  {
    icon: <MapPin size={20} className="text-brand-orange" />,
    label: "Office",
    content: (
      <p className="text-gray-600 font-sans text-sm leading-relaxed">
        SD Building Above Nima High School
        <br />
        Thimphu, Bhutan · P.O. Box 767
      </p>
    ),
  },
  {
    icon: <Clock size={20} className="text-brand-orange" />,
    label: "Response Time",
    content: (
      <p className="text-brand-dark font-semibold font-sans">Within 24 hours</p>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Reach us on the channel you prefer. Our Thimphu team responds to every inquiry within 24 hours."
      />

      {/* Main content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

            {/* Reach-out channels: first, so WhatsApp is near the top on phones */}
            <FadeUp>
              <Suspense fallback={<ContactChannels tour={null} />}>
                <ContactChannelsFromUrl />
              </Suspense>
            </FadeUp>

            {/* Contact info */}
            <FadeUp delay={0.2}>
              <div>
                <h2 className="font-display text-3xl font-bold text-brand-dark mb-3">
                  We&apos;d Love to Hear from You
                </h2>
                <p className="text-gray-600 font-sans leading-relaxed mb-10 text-[15px]">
                  Planning a trip to Bhutan? Whether you have questions about
                  our activities, want a customised itinerary, or are ready to
                  book, message us on Gmail, WhatsApp, or Facebook and our
                  Thimphu team will get back to you within 24 hours.
                </p>

                {/* Contact details */}
                <div className="space-y-3 mb-10">
                  {contactItems.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 bg-white border border-brand-dark/10 p-4"
                    >
                      <div className="w-10 h-10 bg-paper border border-brand-dark/15 flex items-center justify-center shrink-0 shadow-sm">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-sans font-bold text-gray-500 text-xs uppercase tracking-wider mb-1">
                          {item.label}
                        </p>
                        {item.content}
                      </div>
                    </div>
                  ))}
                </div>

                {/* What happens next */}
                <div className="bg-brand-maroon/5 border border-brand-maroon/15 p-7">
                  <h3 className="font-display text-lg font-bold text-brand-dark mb-5">
                    What Happens Next?
                  </h3>
                  <ol className="space-y-4">
                    {[
                      "We receive your message and review your travel preferences.",
                      "Within 24 hours, we send a tailored itinerary proposal.",
                      "We refine the plan together until it's perfect for you.",
                      "Confirm your dates and we handle everything else.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <span className="w-7 h-7 rounded-full bg-brand-orange text-white text-xs font-bold font-sans flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <p className="text-gray-600 font-sans text-sm leading-relaxed pt-0.5">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Location strip */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="font-display text-2xl font-bold text-brand-dark mb-3">
              Based in Thimphu, Bhutan
            </h2>
            <p className="text-gray-600 font-sans leading-relaxed mb-6">
              Our office is located in Thimphu, Bhutan&apos;s vibrant capital
              and the heart of the kingdom. We organise journeys to all regions,
              from the westernmost valleys of Haa and Paro to the remote eastern
              frontier of Trashigang and Trashiyangtse.
            </p>
            <div className="inline-flex items-center gap-2 bg-white border border-brand-dark/15 px-6 py-3 text-sm text-gray-600 font-sans shadow-sm">
              <span className="text-brand-orange font-bold">✓</span>
              Department of Tourism, Bhutan
              <span className="text-gray-300 mx-1">·</span>
              <span className="text-brand-orange font-bold">✓</span>
              ABTO Member
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
