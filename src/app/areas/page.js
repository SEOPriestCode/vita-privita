import Image from "next/image";
import RegionAwareLink from "@/components/RegionAwareLink";
import { getServerRegion } from "@/lib/region";
import { REGIONS } from "@/data/constants";
import { buildFaqSchema, getRegionTreatments } from "@/lib/seo";
import CtaBanner from "@/components/CtaBanner";
import ScrollReveal from "@/components/ScrollReveal";

const NG_ZONES = [
  {
    zone: "Ikoyi & Ultra-Luxury Islands",
    subtitle: "Private Villas, Waterfront Residences & Diplomatic Suites",
    areas: [
      "Banana Island",
      "Old Ikoyi",
      "Bourdillon Road",
      "Parkview Estate",
      "Osborne Foreshore I & II",
      "Glover & Gerrard Road",
    ],
    description:
      "Unmarked, ultra-discreet outcall sessions tailored for private residences, diplomatic quarters, and luxury penthouses in Ikoyi and Banana Island — available day and late night through Detty December.",
    guideHref: "/blog/luxury-massage-banana-island-ikoyi-oniru-eko-atlantic",
    guideLabel: "Ikoyi & Banana Island VIP Guide",
  },
  {
    zone: "Victoria Island, Oniru & Eko Atlantic",
    subtitle: "5-Star Hotels, Corporate Suites & Beachfront Apartments",
    areas: [
      "Victoria Island (VI)",
      "Oniru Estate",
      "Eko Atlantic City",
      "Adeola Odeku & Akin Adesola",
      "Eko Hotel & Landmark Corridor",
      "Kuramo Waters",
    ],
    description:
      "Fast in-room hotel massage and serviced-apartment visits across VI, Oniru, and Eko Atlantic. Ideal after Eko Hotel concerts, Landmark events, or Victoria Island nightlife.",
    guideHref: "/blog/hotel-massage-lagos-guide",
    guideLabel: "VI & Hotel Outcall Guide",
  },
  {
    zone: "Lekki Phase 1, Ikate & Luxury Peninsula",
    subtitle: "Short-Lets, Gated Waterfront Estates & Resorts",
    areas: [
      "Lekki Phase 1 (Admiralty Way)",
      "Pinnock Beach Estate",
      "Nicon Town",
      "Ikate & Elegushi",
      "Osapa London & Agungi",
      "Chevron Drive & Orchid Road",
    ],
    description:
      "Our highest-demand Detty December corridor for short-lets, Airbnbs, and private homes. Same-day and advance Christmas, Boxing Day, and NYE slots available.",
    guideHref: "/blog/december-shortlet-hotel-massage-lekki-pinnock-vgc-ikeja-gra",
    guideLabel: "Lekki & Short-Let Guide",
  },
  {
    zone: "VGC, Ajah & Sangotedo",
    subtitle: "Gated Estates & Coastal Retreats",
    areas: [
      "Victoria Garden City (VGC)",
      "Ajah (Phase 1 & 2)",
      "Abraham Adesanya",
      "Badore & Thomas Estate",
      "Sangotedo",
      "Lakowe & Ibeju-Lekki Axis",
    ],
    description:
      "Private home and estate outcall across VGC, Ajah, and Sangotedo — skip the Lekki–Epe traffic and receive five-star bodywork inside your residence.",
    guideHref: "/blog/massage-ajah-maryland-guide",
    guideLabel: "Ajah & VGC Guide",
  },
  {
    zone: "Ikeja GRA, Magodo & Mainland Estates",
    subtitle: "Executive Residences, Airport Hotels & Gated Mainland",
    areas: [
      "Ikeja GRA",
      "Magodo Phase 1 (Isheri)",
      "Magodo Phase 2 (Shangisha)",
      "Omole Phase 1 & 2",
      "Ogudu GRA & Gbagada",
      "Maryland, Allen & Opebi",
    ],
    description:
      "Dedicated Mainland dispatch serving Magodo, Ikeja GRA, Omole, Ogudu GRA, and Maryland — perfect for business travellers, IJGB returnees, and gated estate residents.",
    guideHref: "/blog/massage-magodo-ikeja-mainland-guide",
    guideLabel: "Magodo & Ikeja GRA Guide",
  },
  {
    zone: "Greater Lagos & Festive Hotspots",
    subtitle: "Clubs in Lagos, Nightlife & Extended Outcall",
    areas: [
      "VI & Oniru Club Corridor",
      "Lekki Phase 1 Lounges",
      "Lagos Island & Marina",
      "Surulere & Yaba",
      "Festac Town & Amuwo-Odofin",
      "Ikorodu & Epe (By Request)",
    ],
    description:
      "Unwinding after clubs in Lagos, beach parties, or concerts? Message our concierge for late-night or morning-after outcall dispatch to your hotel, short-let, or residence anywhere in Lagos.",
    guideHref: "/blog/clubs-in-lagos-nightlife-after-party-massage-guide",
    guideLabel: "Clubs in Lagos & Nightlife Guide",
  },
];

const UK_ZONES = [
  {
    zone: "Mayfair, St James's & Soho (W1)",
    subtitle: "5-Star Hotels & Private Residences",
    areas: ["Mayfair", "Mount Street & Park Lane", "Berkeley Square", "St James's", "Soho", "Covent Garden"],
    description:
      "Punctual, understated in-room hotel and residence visits across W1, tailored for discreet evening and weekend bookings.",
    guideHref: "/blog/massage-mayfair-london",
    guideLabel: "Mayfair Guide",
  },
  {
    zone: "Knightsbridge, Belgravia & Marylebone",
    subtitle: "Prime Central & West London Suites",
    areas: ["Knightsbridge (SW1X)", "Belgravia (SW1)", "Marylebone (W1U)", "Fitzrovia", "Hyde Park Corner", "Sloane Street"],
    description:
      "Bespoke outcall bodywork delivered directly to luxury townhouse hotels, mews homes, and serviced suites.",
    guideHref: "/blog/hotel-massage-london-mayfair-knightsbridge-guide",
    guideLabel: "Hotel Outcall Guide",
  },
  {
    zone: "Chelsea, Kensington & Notting Hill",
    subtitle: "West London Homes & Boutique Hotels",
    areas: ["Chelsea (SW3)", "South Kensington (SW7)", "Kensington (W8)", "Notting Hill (W11)", "Holland Park", "Hampstead (NW3)"],
    description:
      "Unrushed home and suite sessions across West and North London with full privacy and curated aromatic oils.",
    guideHref: "/blog/massage-chelsea-kensington",
    guideLabel: "Chelsea & Kensington Guide",
  },
  {
    zone: "Canary Wharf, City & Shoreditch",
    subtitle: "Executive E14, Square Mile & East London",
    areas: ["Canary Wharf (E14)", "Wood Wharf & South Quay", "City of London (EC2)", "Liverpool Street", "Shoreditch (E1)", "London Bridge (SE1)"],
    description:
      "Late-evening and weekend mobile outcall for City professionals, penthouse residences, and five-star riverside hotels.",
    guideHref: "/blog/massage-canary-wharf-city-shoreditch-london",
    guideLabel: "Canary Wharf & City Guide",
  },
];

const NG_FAQS = [
  {
    q: "Do you offer same-day and late-night Detty December outcall massage in Banana Island, Ikoyi, VI, and Lekki?",
    a: "Yes. Throughout Detty December we operate extended hours (until 22:00 Mon–Thu and 00:00 Fri–Sat) across Banana Island, Old Ikoyi, Parkview, Victoria Island, Oniru, Eko Atlantic, Lekki Phase 1, Pinnock Beach Estate, VGC, and Ajah. Message us on WhatsApp for immediate same-day availability.",
  },
  {
    q: "Can I book an in-room massage at my hotel or short-let apartment in Lagos?",
    a: "Yes. We regularly serve five-star hotels in Victoria Island and Ikoyi (such as Eko Hotel, Wheatbaker, and boutique suites) as well as Airbnb and serviced short-lets in Lekki Phase 1, Oniru, Ikate, Ajah, and Ikeja GRA. Our therapists arrive discreetly with zero visible branding.",
  },
  {
    q: "Do you cover Mainland luxury estates like Magodo Phase 1 & 2, Ikeja GRA, and Ogudu GRA?",
    a: "Yes. We have dedicated Mainland coverage across Ikeja GRA, Magodo Phase 1 (Isheri), Magodo Phase 2 (Shangisha), Omole Phase 1 & 2, Ogudu GRA, and Maryland so Mainland residents never need to cross the bridge.",
  },
  {
    q: "Which massage treatments can be booked for Christmas, Boxing Day, and New Year's Eve in Lagos?",
    a: "All six signature treatments—Yoni, Nuru, Tantric, Lingam, Couples Treatment, and Four-Hand Treatment—are available throughout Christmas, Boxing Day, and NYE. For Couples or Four-Hand sessions during peak December dates, booking 24–72 hours ahead is recommended.",
  },
];

const UK_FAQS = [
  {
    q: "Which London areas and postcodes do you cover for outcall massage?",
    a: "We serve Mayfair (W1), Knightsbridge & Belgravia (SW1), Marylebone (W1U), Chelsea (SW3), Kensington & South Kensington (W8/SW7), Notting Hill (W11), Hampstead (NW3), Canary Wharf (E14), the City of London (EC2), and Shoreditch (E1).",
  },
  {
    q: "Do your therapists visit five-star London hotels and private apartments?",
    a: "Yes. All sessions are 100% outcall to your hotel suite or private residence, with discreet arrival, fresh linens, and warm aromatic oils brought by your therapist.",
  },
];

export default async function AreasPage() {
  const region = await getServerRegion();
  const r = REGIONS[region];
  const isUK = region === "UK";
  const zones = isUK ? UK_ZONES : NG_ZONES;
  const faqs = isUK ? UK_FAQS : NG_FAQS;
  const treatments = getRegionTreatments(region);
  const faqSchema = buildFaqSchema(faqs);

  return (
    <div className="page-fade">
      <section className="page-banner h-[50vh] min-h-[400px] bg-deep flex items-end px-6 md:px-12 pb-12 relative overflow-hidden border-b border-border-purple">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_1.png"
            alt={
              isUK
                ? "Luxury outcall massage locations across London"
                : "Luxury Detty December outcall massage across Banana Island, Ikoyi, VI, Lekki, Ajah, Ikeja and Magodo"
            }
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/40 to-transparent img-overlay" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(168,85,247,0.08)_0%,transparent_60%)]" />
        <ScrollReveal direction="down">
          <div className="section-label">
            {isUK ? "London Outcall Coverage" : "Detty December & Year-Round"}
          </div>
          <h1 className="font-serif text-[clamp(2.3rem,5.5vw,5rem)] font-light leading-none relative z-10 text-white max-w-[950px]">
            {isUK ? (
              <>
                Luxury London <em>Locations</em>
              </>
            ) : (
              <>
                Luxury Lagos <em>Outcall Areas</em>
              </>
            )}
          </h1>
          <p className="text-muted text-[0.9rem] mt-4 max-w-[650px] relative z-10">
            {isUK
              ? "Discreet in-room hotel and private residence massage across Mayfair, Knightsbridge, Belgravia, Chelsea, Kensington, Notting Hill, and Canary Wharf."
              : "Same-day and late-night outcall massage to your home, short-let, or hotel across Banana Island, Old Ikoyi, Victoria Island (VI), Oniru, Eko Atlantic, Lekki Phase 1, VGC, Ajah, Ikeja GRA & Magodo."}
          </p>
        </ScrollReveal>
      </section>

      <section className="py-20 px-6 md:px-12 max-w-[1200px] mx-auto">
        <ScrollReveal>
          <div className="section-label">Service Zones</div>
          <h2 className="section-title">
            {isUK ? (
              <>
                Every Premier <em>London Postcode</em>
              </>
            ) : (
              <>
                Every Luxury Enclave in <em>Lagos</em>
              </>
            )}
          </h2>
          <p className="section-body mb-14">
            {isUK
              ? "Select your London neighbourhood below to read the local guide or book directly via WhatsApp for immediate dispatch."
              : "Avoid Lagos festive gridlock this Detty December. Our vetted therapists dispatch discreetly straight to every premier Island and Mainland estate."}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {zones.map((item, idx) => (
            <ScrollReveal key={item.zone} delay={idx * 0.06}>
              <div className="h-full p-8 rounded-3xl bg-card border border-border-purple flex flex-col justify-between">
                <div>
                  <span className="text-[0.6rem] tracking-[0.25em] uppercase text-purple block mb-2">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl text-white mb-4">
                    {item.zone}
                  </h3>
                  <p className="text-[0.85rem] text-muted leading-[1.8] mb-6">
                    {item.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mb-8">
                    {item.areas.map((a) => (
                      <li
                        key={a}
                        className="text-[0.7rem] text-white/90 bg-surface border border-border-purple px-3 py-1.5 rounded-full"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border-purple">
                  <RegionAwareLink
                    href={item.guideHref}
                    className="text-[0.68rem] tracking-[0.18em] uppercase text-purple hover:text-white no-underline transition-colors"
                  >
                    {item.guideLabel} →
                  </RegionAwareLink>
                  <a
                    href={`https://api.whatsapp.com/send/?phone=${r.whatsapp}&text=${encodeURIComponent(
                      `Hello Vita Privita, I would like to book an outcall massage in ${item.zone}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.68rem] tracking-[0.18em] uppercase bg-purple text-black px-5 py-2.5 rounded-full no-underline hover:bg-purple-light transition-colors font-medium"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* BOOKABLE TREATMENTS QUICK LINKS */}
      <section className="py-16 px-6 md:px-12 max-w-[1200px] mx-auto">
        <ScrollReveal>
          <div className="section-label">Available Across All Areas</div>
          <h2 className="section-title">
            Book by <em>Treatment</em>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {treatments.map((t) => (
              <RegionAwareLink
                key={t.id}
                href={`/treatments/${t.id}`}
                className="p-5 rounded-2xl bg-surface border border-border-purple no-underline hover:border-purple transition-all flex items-center justify-between"
              >
                <div>
                  <div className="font-serif text-lg text-white">{t.name}</div>
                  <div className="text-[0.7rem] text-muted">{t.duration}</div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-lg text-purple">
                    {r.currency}
                    {t.price}
                  </div>
                  <span className="text-[0.6rem] tracking-[0.2em] uppercase text-muted">
                    View →
                  </span>
                </div>
              </RegionAwareLink>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <div className="divider" />

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 px-6 md:px-12 max-w-[900px] mx-auto">
        <ScrollReveal>
          <div className="section-label">Booking FAQ</div>
          <h2 className="section-title">
            {isUK ? (
              <>
                London Outcall <em>Questions</em>
              </>
            ) : (
              <>
                Detty December Booking <em>FAQ</em>
              </>
            )}
          </h2>
          <div className="flex flex-col gap-6 mt-8">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="p-6 rounded-2xl bg-card border border-border-purple"
              >
                <h3 className="font-serif text-xl text-white mb-2">{item.q}</h3>
                <p className="text-[0.85rem] text-muted leading-[1.8] m-0">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <CtaBanner />
    </div>
  );
}
