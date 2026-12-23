import Link from "next/link";
import { BadgeCheck, Plane, Banknote, Lightbulb } from "lucide-react";
import FadeUp from "@/components/FadeUp";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Travel Information | TTT Tshering Tours and Treks",
  description:
    "Everything you need to know before visiting Bhutan: visa requirements, flights, entry process, sustainable development fee, packing tips, and more.",
  path: "/travel-information",
});

const festivals2025 = [
  { name: "Punakha Drubchen & Tshechu", date: "Feb–Mar", location: "Punakha" },
  { name: "Paro Tshechu", date: "March", location: "Paro" },
  { name: "Gasa Tshechu", date: "March", location: "Gasa" },
  { name: "Rhododendron Festival", date: "April", location: "Thimphu" },
  { name: "Ura Yakchoe", date: "April–May", location: "Bumthang" },
  { name: "Nimalung Tshechu", date: "June", location: "Bumthang" },
  { name: "Kurjey Tshechu", date: "June", location: "Bumthang" },
  { name: "Thimphu Tshechu", date: "September–October", location: "Thimphu" },
  { name: "Wangdue Tshechu", date: "October", location: "Wangdue Phodrang" },
  { name: "Jambay Lhakhang Drup", date: "October–November", location: "Bumthang" },
  { name: "Gomphukora", date: "March", location: "Trashigang" },
  { name: "Chhorten Kora", date: "Feb–March", location: "Trashi Yangtse" },
];

const entryCards = [
  {
    icon: <BadgeCheck size={26} className="text-brand-orange" />,
    iconBg: "bg-orange-50",
    title: "Visa & Entry Clearance",
    content: (
      <>
        <p className="text-gray-600 font-sans text-sm leading-relaxed mb-3">
          You can apply for a tourist visa online yourself, or leave it to us.
          Once your travel dates are confirmed, TTT Tshering Tours &amp; Treks
          handles all formalities, including your visa, which must be approved
          before departure, and the guide every visitor needs. A one-time,
          non-refundable visa fee of{" "}
          <strong className="text-brand-maroon">$40 USD</strong> applies.
        </p>
        <p className="text-gray-600 font-sans text-sm leading-relaxed mb-3">
          Upon arrival at Paro International Airport, your clearance is
          endorsed by immigration officers and your visa is stamped into your
          passport. Your guide escorts you through this process seamlessly.
        </p>
        <p className="text-gray-600 font-sans text-sm leading-relaxed">
          <strong className="text-brand-dark">
            Indian, Bangladeshi &amp; Maldivian nationals
          </strong>{" "}
          follow different rules: Indian nationals travel on a permit, while
          Bangladesh and Maldives passport holders can get their visa online
          before travelling or on arrival.
        </p>
      </>
    ),
  },
  {
    icon: <Plane size={26} className="text-brand-orange" />,
    iconBg: "bg-orange-50",
    title: "Flights to Paro",
    content: (
      <>
        <p className="text-gray-600 font-sans text-sm leading-relaxed mb-4">
          The most common method of entering Bhutan is by air into Paro
          International Airport, one of the world&apos;s most dramatic
          landings, surrounded by Himalayan peaks. Two airlines operate
          international routes into Paro:
        </p>
        <ul className="space-y-2.5 text-sm font-sans text-gray-600">
          <li className="flex gap-2.5">
            <span className="text-brand-orange font-bold shrink-0 mt-0.5">→</span>
            <span>
              <strong className="text-brand-dark">Druk Air</strong>,
              Bhutan&apos;s national carrier. Note: Druk Air flights may be
              delayed during the monsoon (July–August). Allow a 24-hour buffer
              before onward connections.
            </span>
          </li>
          <li className="flex gap-2.5">
            <span className="text-brand-orange font-bold shrink-0 mt-0.5">→</span>
            <span>
              <strong className="text-brand-dark">Bhutan Airlines</strong>,
              Private airline with routes from major regional hubs.
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    icon: <Banknote size={26} className="text-brand-orange" />,
    iconBg: "bg-orange-50",
    title: "Sustainable Development Fee",
    content: (
      <>
        <p className="text-gray-600 font-sans text-sm leading-relaxed mb-3">
          Bhutan operates a &ldquo;High Value, Low Impact&rdquo; tourism policy.
          All visitors pay a Sustainable Development Fee (SDF) of{" "}
          <strong className="text-brand-maroon">
            $100 USD per person per night
          </strong>
          , a rate confirmed until December 31, 2029. Children aged 6–11 pay
          50%, children under 6 are exempt, and Indian nationals pay a reduced
          rate of Nu/INR 1,200 per night. The fee supports Bhutan&apos;s
          healthcare, education, and environmental programmes.
        </p>
        <p className="text-gray-600 font-sans text-sm leading-relaxed">
          From January 1, 2026, a 5% GST applies to tourism services in Bhutan,
          though the SDF and visa fee are exempt and unchanged. Both are handled
          within your tour package: the price we quote is what you pay.
        </p>
      </>
    ),
  },
  {
    icon: <Lightbulb size={26} className="text-brand-orange" />,
    iconBg: "bg-orange-50",
    title: "Essential Travel Tips",
    content: (
      <ul className="space-y-2.5 text-sm font-sans text-gray-600">
        {[
          "Tobacco is sold only to adults aged 18 and over, and smoking is allowed only in designated areas.",
          "Dress modestly when visiting dzongs and temples; traditional dress (gho/kira) is required in official buildings.",
          "The Bhutanese currency is the Ngultrum (BTN), pegged 1:1 to the Indian Rupee.",
          "Most ATMs are in Thimphu and Paro, so carry sufficient cash for rural areas.",
          "Altitude sickness can affect visitors above 3,500m; acclimatise gradually.",
          "Mobile connectivity (Bhutan Telecom / TashiCell) covers most valleys but not all trekking routes.",
        ].map((tip, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="text-brand-orange shrink-0 font-bold mt-0.5">✓</span>
            {tip}
          </li>
        ))}
      </ul>
    ),
  },
];

export default function TravelInformationPage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow="Before You Arrive"
        title="Travel Information"
        description="Visa, flights, sustainable development fee, and everything you need to know before departure."
      />

      {/* Getting into Bhutan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-14">
              <p className="font-mono text-brand-orange uppercase tracking-[0.3em] text-[11px] mb-4">
                Entry Requirements
              </p>
              <h2 className="font-display text-4xl font-bold text-brand-dark">
                Getting Into Bhutan
              </h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {entryCards.map((card, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="bg-white border border-brand-dark/15 p-7 hover:border-brand-maroon/40 transition-all duration-300 group h-full">
                  <div
                    className={`w-12 h-12 ${card.iconBg} border border-gray-100 group-hover:border-orange-200 transition-all flex items-center justify-center mb-5`}
                  >
                    {card.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold text-brand-dark mb-4">
                    {card.title}
                  </h3>
                  {card.content}
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp>
            <p className="flex items-center justify-center gap-3 mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 text-center">
              <span className="text-brand-orange">✦</span>
              Visa and fee details checked against the Department of Tourism ·
              December 2026
              <span className="text-brand-orange">✦</span>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Festival Dates */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="font-mono text-brand-orange uppercase tracking-[0.3em] text-[11px] mb-4">
                Plan Around the Celebrations
              </p>
              <h2 className="font-display text-4xl font-bold text-brand-dark">
                Key Festival Dates
              </h2>
              <p className="text-gray-500 font-sans text-sm mt-4 max-w-xl mx-auto">
                Tshechu festivals are among the world&apos;s most extraordinary
                cultural spectacles. Timing your visit with one is highly
                recommended. Contact us for exact dates for your travel year.
              </p>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {festivals2025.map((f, i) => (
              <FadeUp key={i} delay={i * 0.05}>
                <div className="bg-white border border-brand-dark/15 hover:border-brand-maroon/40 transition-all duration-300 p-5">
                  <h4 className="font-display font-bold text-brand-dark text-sm mb-1">
                    {f.name}
                  </h4>
                  <p className="text-brand-orange font-sans text-xs font-bold">
                    {f.date}
                  </p>
                  <p className="text-gray-500 font-sans text-xs mt-0.5">
                    {f.location}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-maroon py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Have More Questions?
            </h2>
            <p className="text-gray-300 font-sans mb-6">
              Our team in Thimphu will answer every question about entry,
              health, packing, and timing, all within 24 hours.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-brand-yellow text-brand-dark px-9 py-4 font-sans font-bold text-sm tracking-wide hover:bg-white transition-colors"
            >
              Ask Us Anything
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
