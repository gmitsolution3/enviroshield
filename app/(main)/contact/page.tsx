import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";

import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import Container from "@/components/Container";
import DottedBackground from "@/components/DottedBackground";
import ContactSection from "@/components/home/ContactSection";
import PageHero from "@/components/PageHero";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title:
    "Contact Enviro Shield | Waterproofing & Flooring Bangladesh",
  description:
    "Contact Enviro Shield in Bangladesh for waterproofing, waterproofing paint, heatproofing, epoxy flooring, PU flooring, injection grouting, expansion joint sealing, sports flooring, polished concrete, 3D epoxy flooring, floor hardener, and ETP coating. Request a consultation for your project.",
  keywords: [
    "contact Enviro Shield",
    "waterproofing services Bangladesh",
    "waterproofing paint",
    "heatproofing services",
    "epoxy flooring Bangladesh",
    "PU flooring Bangladesh",
    "injection grouting services",
    "expansion joint sealing",
    "sports flooring",
    "polished concrete",
    "3D epoxy flooring",
    "floor hardener",
    "ETP coating",
    "construction consultation Bangladesh",
  ],
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: "Contact Enviro Shield | Waterproofing & Flooring Bangladesh",
    description:
      "Contact Enviro Shield in Bangladesh for waterproofing, waterproofing paint, heatproofing, epoxy flooring, PU flooring, injection grouting, expansion joint sealing, sports flooring, polished concrete, 3D epoxy flooring, floor hardener, and ETP coating. Request a consultation for your project.",
    type: "website",
    url: `${siteUrl}/contact`,
    images: [
      {
        url: "/images/page banners/contact-banner.png",
        width: 1200,
        height: 630,
        alt: "Contact Enviroshield for waterproofing, flooring and protective coating consultation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Enviro Shield | Waterproofing & Flooring Bangladesh",
    description:
      "Contact Enviro Shield in Bangladesh for waterproofing, waterproofing paint, heatproofing, epoxy flooring, PU flooring, injection grouting, expansion joint sealing, sports flooring, polished concrete, 3D epoxy flooring, floor hardener, and ETP coating. Request a consultation for your project.",
    images: ["/images/page banners/contact-banner.png"],
  },
};

const faqs = [
  {
    q: "What is the best roof waterproofing solution in Bangladesh?",
    a: "For flat concrete roofs, a multi-layer liquid membrane system works best in Bangladesh's heavy monsoon and summer heat. EnviroShield's 7 Layer Waterproofing combines a penetrating primer, levelling coats, a high-elastic membrane and solar-reflective PU top coats. It seals leaks and reduces roof heat at the same time.",
  },
  {
    q: "How much does roof waterproofing cost per square foot in Dhaka?",
    a: "The cost depends on the roof's condition, size, cracks and the system you choose. Small roofs and roofs needing major repair cost more per square foot. We visit the site, inspect the roof and give a written quotation with the exact rate, so you pay only for what your roof needs.",
  },
  {
    q: "Is 7 layer waterproofing a good alternative to traditional jolchhad (lime terracing)?",
    a: "Yes. Traditional jolchhad adds heavy load to the slab, cracks over time and is hard to repair. Our 7 layer system is lightweight, flexible and seamless, so it moves with the building without cracking. It also reflects sunlight, keeping the top floor cooler.",
  },
  {
    q: "How long does the 7 layer waterproofing take to complete?",
    a: "A typical residential roof takes about 7 days. Each layer needs its own curing time before the next is applied, and we never rush this step. Proper curing is what makes the system last.",
  },
  {
    q: "Do you provide a warranty on waterproofing work?",
    a: "Yes. EnviroShield provides a written warranty on our waterproofing work, with the period stated on your quotation. Our team also visits for any issue within the warranty period.",
  },
  {
    q: "Can you fix a roof that is already leaking during the rainy season?",
    a: "Yes. We first find the source of the leak, then repair cracks and weak joints before applying the waterproofing. For active leaks in slabs, basements or tanks, we can use injection pressure grouting to stop water even while it is flowing.",
  },
  {
    q: "Does roof waterproofing also reduce heat inside the house?",
    a: "Yes. The top coats of our system use highly solar-reflective PU AquaShield, which reflects a large part of the sun's heat. Many clients notice a cooler top floor and lower fan and AC use after the work.",
  },
  {
    q: "How do I know if my building needs waterproofing?",
    a: "Common signs are damp patches or stains on the ceiling, peeling paint, bubbling plaster, fungus or mould smell, cracks on the roof surface and water collecting after rain. If you see any of these, book an inspection before the damage spreads to the steel inside the concrete.",
  },
  {
    q: "Do you waterproof bathrooms, basements and water tanks too?",
    a: "Yes. Besides roofs, we waterproof bathrooms, kitchens, balconies, basements, underground and overhead water tanks, swimming pools and lift pits. We choose the right system for each, such as cementitious, PU or injection grouting.",
  },
  {
    q: "Which areas do you serve?",
    a: "We work across Bangladesh, including Dhaka, Savar, Gazipur, Narayanganj, Chattogram, Cumilla and Rajshahi. Contact us with your location and we will arrange a site visit.",
  },
  {
    q: "Is the waterproofing safe for water tanks and the environment?",
    a: "For drinking water tanks, we use cement-based waterproofing that is safe once fully cured. Our roof coatings are water-based and low in VOCs, so there is no strong smell or harm to your family during application.",
  },
  {
    q: "How can I book a site inspection?",
    a: "Call or WhatsApp us at 01613-220101, or fill in our online form. Our engineer will visit, inspect the problem and give you a clear written quotation.",
  },
];


   const office = {
     name: "Enviroshield Office",
     address: "House #13~15, Road # 22, Block # B, Bauniabad R/A, Mirpur-11, Dhaka., Mirpur, Bangladesh, 1216",
     coords: "23.82078688876327, 90.37967728427371", 
     hours: "Sat – Thu · 9:00 AM – 6:00 PM",
   };

const mapQuery = encodeURIComponent(office.address);
const mapEmbedSrc = `https://maps.google.com/maps?q=${office.coords}&z=17&output=embed`;
const mapDirectionsHref = `https://www.google.com/maps/dir/?api=1&destination=${office.coords}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Let's create something beautiful together."
        text="Tell us a little about your space and what you have in mind. We will get back to you with clear next steps."
        image="/images/page banners/contact-banner.png"
        imageAlt="Contact Enviroshield"
      />

      <ContactSection full />

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="relative overflow-hidden bg-mist/50 py-[112px] max-[900px]:py-20 max-[600px]:py-16"
      >
        <DottedBackground color="orange" />
        <Container>
          <div className="mx-auto max-w-[820px]">
            <Reveal dir="up">
              <div className="mb-9 text-center">
                <span className="mb-4 inline-flex items-center rounded-full border border-blue/20 bg-blue/[0.06] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-blue">
                  FAQ
                </span>

                <h2
                  id="faq-heading"
                  className="mb-3 text-[clamp(32px,4vw,48px)] leading-[1.05] tracking-[-0.04em] text-navy"
                >
                  Frequently asked questions
                </h2>

                <p className="mx-auto max-w-[520px] text-ink">
                  A few things we are often asked. If your question is
                  not here, just send us a message.
                </p>
              </div>
            </Reveal>

            <StaggerContainer className="grid gap-3">
              {faqs.map((faq, index) => {
                const faqThemes = [
                  {
                    details:
                      "hover:border-paint-purple/45 open:border-paint-purple/45 open:shadow-[0_10px_30px_-14px_rgba(173,32,142,0.32)]",
                    bar: "bg-paint-purple",
                    num: "text-paint-purple/55 group-open:text-paint-purple",
                    plus: "group-hover:border-paint-purple/45 group-open:border-paint-purple group-open:bg-paint-purple",
                  },
                  {
                    details:
                      "hover:border-paint-sky/45 open:border-paint-sky/45 open:shadow-[0_10px_30px_-14px_rgba(38,145,201,0.32)]",
                    bar: "bg-paint-sky",
                    num: "text-paint-sky/55 group-open:text-paint-sky",
                    plus: "group-hover:border-paint-sky/45 group-open:border-paint-sky group-open:bg-paint-sky",
                  },
                  {
                    details:
                      "hover:border-paint-cyan/45 open:border-paint-cyan/45 open:shadow-[0_10px_30px_-14px_rgba(0,167,163,0.32)]",
                    bar: "bg-paint-cyan",
                    num: "text-paint-cyan/55 group-open:text-paint-cyan",
                    plus: "group-hover:border-paint-cyan/45 group-open:border-paint-cyan group-open:bg-paint-cyan",
                  },
                  {
                    details:
                      "hover:border-paint-green/45 open:border-paint-green/45 open:shadow-[0_10px_30px_-14px_rgba(94,174,89,0.32)]",
                    bar: "bg-paint-green",
                    num: "text-paint-green/55 group-open:text-paint-green",
                    plus: "group-hover:border-paint-green/45 group-open:border-paint-green group-open:bg-paint-green",
                  },
                  {
                    details:
                      "hover:border-paint-orange/45 open:border-paint-orange/45 open:shadow-[0_10px_30px_-14px_rgba(247,141,30,0.32)]",
                    bar: "bg-paint-orange",
                    num: "text-paint-orange/55 group-open:text-paint-orange",
                    plus: "group-hover:border-paint-orange/45 group-open:border-paint-orange group-open:bg-paint-orange",
                  },
                  {
                    details:
                      "hover:border-paint-slate/45 open:border-paint-slate/45 open:shadow-[0_10px_30px_-14px_rgba(79,84,104,0.32)]",
                    bar: "bg-paint-slate",
                    num: "text-paint-slate/55 group-open:text-paint-slate",
                    plus: "group-hover:border-paint-slate/45 group-open:border-paint-slate group-open:bg-paint-slate",
                  },
                ];
                const theme = faqThemes[index % faqThemes.length];

                return (
                  <StaggerItem key={faq.q}>
                    <details
                      name="faq"
                      className={`group relative overflow-hidden rounded-[14px] border border-line bg-white transition-all duration-300 ${theme.details}`}
                    >
                      {/* active accent bar */}
                      <span
                        className={`pointer-events-none absolute inset-y-0 left-0 w-1 origin-top scale-y-0 transition-transform duration-300 group-open:scale-y-100 ${theme.bar}`}
                      />

                      <summary className="flex cursor-pointer list-none items-center gap-4 px-[22px] py-[18px] outline-none focus-visible:ring-2 focus-visible:ring-blue/40 [&::-webkit-details-marker]:hidden">
                        <span
                          className={`text-sm font-bold tabular-nums transition-colors ${theme.num}`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="flex-1 text-base font-bold text-navy">
                          {faq.q}
                        </span>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-mist text-navy transition-all duration-300 group-open:rotate-[135deg] group-open:text-white ${theme.plus}`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </summary>

                      <div className="animate-in fade-in slide-in-from-top-1 px-[22px] pb-5 pl-[62px] duration-300 max-[600px]:pl-[22px]">
                        <p className="leading-[1.7] text-ink">{faq.a}</p>
                      </div>
                    </details>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section
        aria-label="Enviroshield location"
        className="py-[112px] max-[900px]:py-20 max-[600px]:py-16"
      >
        <Container>
          <Reveal dir="scale">
            <div className="relative overflow-hidden rounded-[22px] border border-line bg-mist shadow-[0_18px_50px_-24px_rgba(0,51,78,0.35)]">
              <div className="h-[440px] max-[900px]:h-[360px]">
                <iframe
                  title={`${office.name} location - ${office.address}`}
                  width="100%"
                  height="100%"
                  className="border-0 grayscale-[0.35] transition duration-500 hover:grayscale-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={mapEmbedSrc}
                />
              </div>

              {/* Floating info card (stacks under the map on mobile) */}
              <div className="p-4 min-[901px]:pointer-events-none min-[901px]:absolute min-[901px]:left-6 min-[901px]:top-6 min-[901px]:w-[320px] min-[901px]:p-0">
                <div className="pointer-events-auto rounded-[16px] border border-paint-cyan/30 border-t-4 border-t-paint-cyan bg-white p-5 shadow-[0_12px_40px_-12px_rgba(0,51,78,0.3)]">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paint-cyan/12 text-paint-cyan">
                      <MapPin className="h-5 w-5" />
                    </span>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-paint-cyan">
                        Visit us
                      </p>

                      <h3 className="mt-1 text-lg font-bold leading-tight tracking-[-0.02em] text-navy">
                        {office.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-ink">
                        {office.address}
                      </p>

                      <p className="mt-1 text-sm text-ink/70">
                        {office.hours}
                      </p>
                    </div>
                  </div>

                  <a
                    href={mapDirectionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-paint-orange text-sm font-bold text-white shadow-[0_4px_14px_rgba(247,141,30,0.28)] transition-colors hover:bg-[#d9770f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paint-orange/40 focus-visible:ring-offset-2"
                  >
                    Get directions
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}