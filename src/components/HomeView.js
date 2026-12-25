"use client";

import Image from "next/image";
import RegionAwareLink from "@/components/RegionAwareLink";
import { useRegion } from "@/context/RegionContext";
import { REGIONS } from "@/data/constants";
import OutcallStrip from "@/components/OutcallStrip";
import CtaBanner from "@/components/CtaBanner";
import HeroSlider from "@/components/HeroSlider";
import ScrollReveal from "@/components/ScrollReveal";
import TreatmentCard from "@/components/TreatmentCard";
import { motion } from "framer-motion";

export default function HomeView({ faqs = [] }) {
  const { region, TREATMENTS } = useRegion();
  const r = REGIONS[region];

  const areas =
    region === "UK"
      ? [
          {
            name: "Mayfair & W1",
            detail: "Five-star hotel & private residence outcall",
            href: "/blog/massage-mayfair-london",
          },
          {
            name: "Knightsbridge, Belgravia & Marylebone",
            detail: "Discreet in-room hotel suites across SW1 & W1",
            href: "/blog/hotel-massage-london-mayfair-knightsbridge-guide",
          },
          {
            name: "Chelsea & Kensington",
            detail: "Private West London home & suite visits",
            href: "/blog/massage-chelsea-kensington",
          },
          {
            name: "Notting Hill & North London",
            detail: "Same-day evening & weekend sessions",
            href: "/blog/massage-notting-hill-london",
          },
          {
            name: "Canary Wharf, City & Shoreditch",
            detail: "Executive E14, EC2 & East London outcall",
            href: "/blog/massage-canary-wharf-city-shoreditch-london",
          },
          {
            name: "London Festive & NYE Escapes",
            detail: "Christmas & New Year wellness across London",
            href: "/blog/detty-december-london-guide",
          },
        ]
      : [
          {
            name: "Banana Island & Old Ikoyi",
            detail: "Parkview, Bourdillon, Osborne Foreshore & waterfront villas",
            href: "/blog/luxury-massage-banana-island-ikoyi-oniru-eko-atlantic",
          },
          {
            name: "Victoria Island, Oniru & Eko Atlantic",
            detail: "Eko Hotel, Landmark suites & discreet short-let outcall",
            href: "/blog/hotel-massage-lagos-guide",
          },
          {
            name: "Lekki Phase 1, Pinnock Beach & VGC",
            detail: "Admiralty Way, Nicon Town, Osapa London, Chevron & short-lets",
            href: "/blog/december-shortlet-hotel-massage-lekki-pinnock-vgc-ikeja-gra",
          },
          {
            name: "Ajah & Sangotedo",
            detail: "Ajah Phase 1 & 2, Abraham Adesanya & Lekki–Epe estates",
            href: "/blog/massage-ajah-maryland-guide",
          },
          {
            name: "Ikeja GRA, Magodo & Ogudu GRA",
            detail: "Magodo Phase 1 & 2, Omole, Allen Avenue & Maryland",
            href: "/blog/massage-magodo-ikeja-mainland-guide",
          },
          {
            name: "Detty December, Christmas & NYE",
            detail: "Same-day & late-night festive bookings across Lagos",
            href: "/blog/detty-december-outcall-lekki-vi-ikoyi-ajah-ikeja-magodo",
          },
        ];

  return (
    <div className="page-fade">
      {/* HERO SLIDER */}
      <HeroSlider />

      {/* OUTCALL STRIP */}
      <OutcallStrip />

      {/* ABOUT PREVIEW */}
      <section className="py-16 sm:py-24 px-6 sm:px-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <ScrollReveal>
              <div>
                <div className="section-label">About Vita Privita</div>
                <h2 className="section-title">
                  Where Luxury<br />
                  Meets <em>Intimacy</em>
                </h2>
                <p className="section-body">
                  Vita Privita is a premier outcall massage service offering an
                  exclusive range of full-body, sensual, and therapeutic massage
                  treatments. We bring the highest standard of professional
                  bodywork directly to your home, short-let, or hotel throughout{" "}
                  {r.location}. Our team of highly trained therapists are masters
                  of discretion, professionalism, and pleasure.
                </p>

                <div className="grid grid-cols-2 gap-8 mt-12">
                  {[
                    ["8+", "Years Experience"],
                    ["500+", "Satisfied Clients"],
                    ["6", "Signature Treatments"],
                    ["100%", "Discreet Service"],
                  ].map(([n, l], idx) => (
                    <motion.div
                      key={l}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + idx * 0.1 }}
                    >
                      <span className="font-serif text-[3rem] font-light text-purple leading-none block mb-1.5">
                        {n}
                      </span>
                      <span className="text-[0.65rem] tracking-[0.2em] uppercase text-muted">
                        {l}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-10">
                  <RegionAwareLink href="/about" className="btn-outline">
                    Our Story →
                  </RegionAwareLink>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <div className="relative">
                <div className="w-full aspect-[3/4] overflow-hidden relative rounded-3xl glass-card-purple p-2 group">
                  <div className="relative w-full h-full overflow-hidden rounded-[1.25rem]">
                    <Image
                      src="/images/11.jpg"
                      alt={`Luxury outcall massage session in ${r.location}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover opacity-100 group-hover:scale-105 transition-transform duration-1000"
                      onContextMenu={(e) => e.preventDefault()}
                      draggable={false}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent img-overlay rounded-[1.25rem]" />
                  <div className="absolute inset-5 border border-white/10 rounded-[1rem] pointer-events-none" />
                </div>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -bottom-6 -right-6 w-[130px] h-[130px] text-white flex flex-col items-center justify-center text-center text-[0.55rem] tracking-[0.15em] uppercase leading-[1.6] glass-card-purple rounded-full border-purple/30 z-20"
                >
                  <strong className="text-[2rem] font-medium block leading-none text-purple">
                    8
                  </strong>
                  Years of Excellence
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SERVICES */}
      <section className="py-16 sm:py-24 px-6 sm:px-12">
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <div className="section-label">Our Treatments</div>
            <h2 className="section-title">
              Signature <em>Experiences</em>
            </h2>
            <p className="section-body mb-16">
              Every massage treatment is tailored to your desires and carried
              out with absolute professionalism. Select a service below to
              discover more.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TREATMENTS.map((t, idx) => (
              <ScrollReveal key={t.id} delay={idx * 0.1}>
                <TreatmentCard t={t} r={r} index={idx} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* AREAS WE SERVE */}
      <section className="py-16 sm:py-24 px-6 sm:px-12">
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <div className="section-label">Outcall Coverage</div>
            <h2 className="section-title">
              {region === "UK" ? (
                <>
                  London Areas We <em>Serve</em>
                </>
              ) : (
                <>
                  Lagos Locations &amp; <em>Detty December</em>
                </>
              )}
            </h2>
            <p className="section-body mb-12">
              {region === "UK"
                ? "Discreet home, apartment, and five-star hotel outcall massage across Mayfair, Knightsbridge, Belgravia, Marylebone, Chelsea, Kensington, Notting Hill, Canary Wharf, and the City of London."
                : "Discreet home, short-let, and 5-star hotel outcall massage across Banana Island, Old Ikoyi, Parkview, Victoria Island (VI), Oniru, Eko Atlantic, Lekki Phase 1, Pinnock Beach, VGC, Ajah, Ikeja GRA & Magodo — same-day and late-night through Christmas & NYE."}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area, idx) => (
              <ScrollReveal key={area.name} delay={idx * 0.06}>
                <RegionAwareLink
                  href={area.href}
                  className="block p-6 rounded-2xl bg-card border border-border-purple no-underline transition-all duration-300 hover:border-purple hover:-translate-y-1 group"
                >
                  <h3 className="font-serif text-xl text-white mb-2 group-hover:text-purple transition-colors">
                    {area.name}
                  </h3>
                  <p className="text-[0.8rem] text-muted leading-[1.7] mb-4">
                    {area.detail}
                  </p>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-purple group-hover:text-white transition-colors">
                    View Area Guide →
                  </span>
                </RegionAwareLink>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <RegionAwareLink href="/areas" className="btn-outline">
              {region === "UK"
                ? "View All London Areas →"
                : "View All Luxury Lagos Areas →"}
            </RegionAwareLink>
            <a
              href={`https://api.whatsapp.com/send/?phone=${r.whatsapp}&text=${encodeURIComponent(
                region === "UK"
                  ? "Hello Vita Privita UK, I would like to book an outcall massage in London."
                  : "Hello Vita Privita, I would like to book a December outcall massage in Lagos."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              {region === "UK" ? "Book London Session" : "Book December Session"}
            </a>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* FAQ */}
      <section className="py-16 sm:py-24 px-6 sm:px-12">
        <div className="max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="section-label">Massage Guide &amp; FAQ</div>
            <h2 className="section-title">
              {region === "UK" ? (
                <>
                  Outcall Massage <em>Questions</em>
                </>
              ) : (
                <>
                  Lagos Massage &amp; <em>December FAQ</em>
                </>
              )}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-2xl bg-surface border border-border-purple"
              >
                <h3 className="font-serif text-xl text-white mb-3">{item.q}</h3>
                <p className="text-[0.82rem] text-muted leading-[1.8] m-0">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner />
    </div>
  );
}
