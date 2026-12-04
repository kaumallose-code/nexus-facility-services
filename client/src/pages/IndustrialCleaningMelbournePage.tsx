import { ArrowRight, CheckCircle2, ChevronDown, Phone, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import EnquiryFormDialog from "@/components/EnquiryFormDialog";
import PageMeta from "@/components/PageMeta";

const HERO_IMAGE = "/industrial-warehouse-cleaning-melbourne.webp";
const FLOOR_IMAGE = "/manus-storage/nexus-floor-stripping-sealing_9a38d672.jpg";
const FACILITY_IMAGE = "/manus-storage/nexus_van_warehouse_4e0b9698.jpg";
const OPERATIONS_IMAGE = "/manus-storage/services_bg_escalator_534aa57a.png";
const LOGO_IMAGE = "/manus-storage/nexus_facility_group_logo_714c02df.png";
const PHONE = "0477 376 440";
const EMAIL = "admin.hr@nexusfacility.au";

const sectionStyle = { borderColor: "oklch(0.75 0.18 210 / 0.15)" };
const panelStyle = { background: "oklch(0.13 0.05 245)", borderColor: "oklch(0.62 0.22 230 / 0.22)" };
const darkPanelStyle = { background: "oklch(0.12 0.05 245)", borderColor: "oklch(0.75 0.18 210 / 0.16)" };

const facilityTypes = [
  ["Warehouse Cleaning", "Scheduled cleaning for warehouse floors, accessible storage areas, walkways, loading areas and staff facilities."],
  ["Factory & Manufacturing Facility Cleaning", "Cleaning programs for accessible factory areas, shared workspaces, staff amenities and agreed production-adjacent surfaces."],
  ["Distribution & Logistics Centre Cleaning", "Practical cleaning support for busy distribution facilities, dispatch areas, pedestrian routes and shared operational spaces."],
  ["Workshops & Industrial Units", "Cleaning for accessible workshop floors, common areas, offices and amenities. Specialist requirements are assessed separately."],
  ["Industrial Offices & Staff Facilities", "Regular cleaning for administration offices, reception areas, meeting rooms, kitchens, bathrooms and break rooms."],
  ["Commercial Industrial Properties", "Coordinated cleaning support for industrial property managers, business parks and multi-tenancy facilities."],
] as const;

const capabilities = [
  ["Industrial Floor Cleaning", "Removal of accumulated dirt from agreed surfaces using suitable equipment and methods. Potential inclusions are mechanical scrubbing, sweeping, vacuuming and routine hard-floor maintenance."],
  ["Warehouse Floor & Walkway Cleaning", "Cleaning of accessible warehouse floors, pedestrian walkways, common areas and agreed traffic zones."],
  ["Dust & General Debris Removal", "Removal of accumulated dust and ordinary non-hazardous debris from accessible surfaces, floors, ledges and agreed areas."],
  ["Loading & Dispatch Area Cleaning", "Cleaning of accessible loading bays, dispatch zones and surrounding areas, coordinated with site access and vehicle movement."],
  ["Staff Amenities & Bathroom Cleaning", "Toilets, basins, mirrors, washroom floors, change rooms and shared employee facilities."],
  ["Lunchroom & Kitchen Cleaning", "Accessible benches, sinks, tables, appliance exteriors, floors and shared touchpoints in staff kitchens and break rooms."],
  ["Industrial Office Cleaning", <>Routine cleaning of administration areas, workstations, reception spaces and meeting rooms. For dedicated workplace cleaning, see our <Link href="/office-cleaning-melbourne" className="underline" style={{ color: "oklch(0.62 0.22 230)" }}>Office Cleaning Melbourne services</Link>.</>],
  ["Periodic Industrial Deep Cleaning", "Additional cleaning for areas needing more attention than routine maintenance, with scope, equipment and timing agreed with you."],
  ["Pressure Washing & External Cleaning", "Where suitable and included in the agreed scope, external cleaning of hard surfaces, accessible entrances and surrounding areas."],
  ["General Waste & Consumables", "Bin emptying, liner replacement and agreed consumable replenishment as part of your regular program."],
] as const;

const quoteFactors = [
  ["Facility size", "Floor area and layout"],
  ["Cleaning frequency", "Regular or periodic cleaning"],
  ["Surface condition", "General dirt and cleaning requirements"],
  ["Equipment", "Suitable cleaning methods and machinery"],
  ["Operating hours", "Access and shift arrangements"],
  ["Additional services", "Deep cleaning and specialist requirements"],
] as const;

const faqs = [
  ["What is industrial cleaning?", "Industrial cleaning is the maintenance of factories, warehouses, manufacturing facilities and other industrial workplaces. It may include floor cleaning, dust removal, accessible operational areas, staff amenities and shared facilities, depending on the agreed scope."],
  ["What is included in warehouse cleaning?", "Warehouse cleaning may include accessible floors, walkways, loading areas, general dust removal, offices, bathrooms, lunchrooms and shared spaces. The exact inclusions depend on the facility and the agreed requirements."],
  ["Do you provide factory cleaning in Melbourne?", "Nexus Facility Group provides cleaning support for suitable factory and industrial environments, with a focus on Melbourne's south-east. Production machinery and specialist cleaning requirements must be assessed separately."],
  ["How often should a warehouse be professionally cleaned?", "Frequency depends on foot traffic, operational activity, dust accumulation and facility requirements. Some warehouses need daily maintenance, while others suit weekly or periodic programs."],
  ["Can industrial cleaning be arranged outside business hours?", "Cleaning schedules can be discussed around your operating hours, shift patterns and access requirements. After-hours arrangements are subject to availability and agreement."],
  ["Do you offer industrial floor scrubbing?", "Industrial floor scrubbing can be considered as part of the scope, depending on the floor material, condition, available equipment and site requirements."],
  ["How much does warehouse cleaning cost?", "Prices depend on facility size, cleaning frequency, surface condition, equipment requirements and scope of work. Contact Nexus Facility Group for a tailored quote."],
  ["Do you offer one-off industrial deep cleaning?", "Periodic and one-off deep cleans can be discussed with our team. Scope and timing are assessed according to the facility's condition and operational requirements."],
  ["Do you remove hazardous industrial waste?", "Hazardous waste, asbestos and chemical spill response are not included in routine industrial cleaning. These need separate specialist assessment and appropriately licensed services where required."],
  ["Which areas of Melbourne do you service?", "Nexus Facility Group is based in Clyde North and focuses on Melbourne's south-east. Contact our team with your facility location to confirm availability."],
  ["Can you clean offices inside warehouses?", "Yes. Administration offices, reception areas, meeting rooms, kitchens and staff amenities can be included in an agreed industrial cleaning program."],
  ["How do I arrange an industrial cleaning quote?", "Contact Nexus Facility Group with your facility address, approximate size, required cleaning tasks and preferred schedule. We will discuss next steps and whether a site visit is needed."],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.nexusfacility.au/industrial-cleaning#webpage",
      url: "https://www.nexusfacility.au/industrial-cleaning",
      name: "Industrial & Warehouse Cleaning Melbourne | Nexus",
      description: "Industrial and warehouse cleaning in Melbourne’s south-east. Nexus Facility Group cleans factories, warehouses and logistics facilities. Request a tailored quote.",
      inLanguage: "en-AU",
      isPartOf: { "@id": "https://www.nexusfacility.au/#website" },
      about: { "@id": "https://www.nexusfacility.au/industrial-cleaning#service" },
    },
    {
      "@type": "Service",
      "@id": "https://www.nexusfacility.au/industrial-cleaning#service",
      name: "Industrial & Warehouse Cleaning Melbourne",
      serviceType: "Industrial cleaning",
      description: "Professional industrial and warehouse cleaning services for factories, distribution centres, logistics facilities and commercial industrial properties across Melbourne’s south-east.",
      provider: { "@id": "https://www.nexusfacility.au/#business" },
      areaServed: ["Clyde North", "South East Melbourne", "Casey", "Cardinia"],
      url: "https://www.nexusfacility.au/industrial-cleaning",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.nexusfacility.au/industrial-cleaning#breadcrumbs",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nexusfacility.au/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.nexusfacility.au/services" },
        { "@type": "ListItem", position: 3, name: "Industrial & Warehouse Cleaning", item: "https://www.nexusfacility.au/industrial-cleaning" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.nexusfacility.au/industrial-cleaning#faq",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
} satisfies Record<string, unknown>;

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-7 text-4xl font-black uppercase leading-none md:text-5xl" style={{ color: "oklch(0.95 0.01 240)", fontFamily: "'Barlow Condensed', sans-serif" }}>
    {children}
  </h2>
);

const Subheading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-3 text-2xl font-black uppercase" style={{ color: "oklch(0.95 0.01 240)", fontFamily: "'Barlow Condensed', sans-serif" }}>
    {children}
  </h3>
);

const Body = ({ children }: { children: React.ReactNode }) => <p className="leading-relaxed" style={{ color: "oklch(0.74 0.05 230)" }}>{children}</p>;

function Photo({ src, alt, className = "h-72 md:h-96" }: { src: string; alt: string; className?: string }) {
  return <div className="overflow-hidden border" style={{ borderColor: "oklch(0.62 0.22 230 / 0.25)" }}><img src={src} alt={alt} loading="lazy" className={`w-full object-cover ${className}`} /></div>;
}

export default function IndustrialCleaningMelbournePage() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.05 245)" }}>
      <PageMeta
        title="Industrial & Warehouse Cleaning Melbourne | Nexus"
        description="Industrial and warehouse cleaning in Melbourne’s south-east. Nexus Facility Group cleans factories, warehouses and logistics facilities. Request a tailored quote."
        canonicalPath="/industrial-cleaning"
        keywords="industrial cleaning Melbourne, warehouse cleaning Melbourne, factory cleaning Melbourne, industrial cleaning services Melbourne, industrial cleaners Melbourne, warehouse cleaning services Melbourne, warehouse cleaners Melbourne"
        structuredData={structuredData}
      />

      <section className="relative overflow-hidden border-b" style={sectionStyle}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${HERO_IMAGE})` }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, oklch(0.07 0.04 245 / 0.97) 0%, oklch(0.08 0.04 245 / 0.88) 52%, oklch(0.08 0.04 245 / 0.45) 100%)" }} />
        <div className="relative container grid min-h-[700px] items-center gap-12 py-24 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-7 text-xs font-bold uppercase tracking-wider" style={{ color: "oklch(0.68 0.08 230)" }}>
              <Link href="/" className="hover:underline">Home</Link><span className="mx-2" aria-hidden="true">&gt;</span><Link href="/services" className="hover:underline">Services</Link><span className="mx-2" aria-hidden="true">&gt;</span><span style={{ color: "oklch(0.62 0.22 230)" }}>Industrial &amp; Warehouse Cleaning</span>
            </nav>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "oklch(0.62 0.22 230)" }}>Industrial · Warehouse · Factory Cleaning</p>
            <h1 className="mb-5 max-w-4xl text-5xl font-black uppercase leading-none md:text-7xl" style={{ color: "oklch(0.95 0.01 240)", fontFamily: "'Barlow Condensed', sans-serif" }}>Industrial &amp; Warehouse Cleaning Melbourne</h1>
            <p className="mb-7 text-2xl font-bold uppercase md:text-3xl" style={{ color: "oklch(0.80 0.05 230)", fontFamily: "'Barlow Condensed', sans-serif" }}>A cleaner facility. A better working environment.</p>
            <div className="max-w-2xl space-y-5 text-lg"><Body>Nexus Facility Group provides professional industrial and warehouse cleaning services for factories, distribution centres, logistics facilities and commercial industrial properties across Melbourne’s south-east.</Body><Body>Based in Clyde North, we develop cleaning programs around your facility, operating hours and everyday requirements, helping you maintain a clean and organised workplace without unnecessary disruption.</Body><Body>From warehouse floors and loading areas to staff amenities and administration offices, we make it easier to manage the cleaning needs of your industrial facility.</Body></div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"><EnquiryFormDialog mode="commercial" triggerLabel="Request a Quote" /><a href="tel:+61477376440" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider" style={{ color: "oklch(0.78 0.05 230)", fontFamily: "'Barlow Condensed', sans-serif" }}><Phone className="h-4 w-4" /> Call {PHONE}</a></div>
            <div className="mt-7 grid gap-2 text-sm sm:grid-cols-2" style={{ color: "oklch(0.78 0.05 230)" }}><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: "oklch(0.62 0.22 230)" }} />Tailored cleaning programs</span><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: "oklch(0.62 0.22 230)" }} />Professional equipment</span><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: "oklch(0.62 0.22 230)" }} />Local Melbourne team</span><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: "oklch(0.62 0.22 230)" }} />Clear communication</span></div>
          </div>
          <div className="relative overflow-hidden border bg-slate-950/70" style={{ borderColor: "oklch(0.62 0.22 230 / 0.40)" }}>
            <img src={HERO_IMAGE} alt="Cleaner maintaining a warehouse floor with a ride-on floor cleaning machine" className="h-[480px] w-full object-cover lg:h-[560px]" />
            <div className="absolute left-[46%] top-[18%] w-32 -translate-x-1/2 rounded bg-white/95 p-2 shadow-xl"><img src={LOGO_IMAGE} alt="Nexus Facility Group brand logo displayed on the visible cleaning personnel" className="h-auto w-full object-contain" /></div>
            <div className="absolute inset-x-0 bottom-0 bg-slate-950/85 p-5"><p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: "oklch(0.62 0.22 230)" }}>Industrial floor cleaning support</p><p className="mt-2 text-sm" style={{ color: "oklch(0.78 0.05 230)" }}>A genuine Nexus Facility Group photograph supplied for this service page.</p></div>
          </div>
        </div>
      </section>

      <section className="border-b py-20" style={sectionStyle}><div className="container grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div><SectionHeading>Professional Industrial Cleaning Services in Melbourne</SectionHeading><div className="max-w-4xl space-y-5"><Body>Keeping a busy industrial facility clean takes more than a standard cleaning routine. Daily deliveries, moving equipment, dust and heavy foot traffic create different cleaning challenges. At Nexus Facility Group, we discuss the areas that need attention, the surfaces being cleaned and the times when cleaning can take place with minimal interruption.</Body><Body>Whether you manage a warehouse, factory, distribution centre or industrial business park, we can develop a cleaning scope that suits your facility. Our industrial cleaning services complement our broader <Link href="/commercial-cleaning-melbourne" className="underline" style={{ color: "oklch(0.62 0.22 230)" }}>commercial cleaning services in Melbourne</Link>.</Body></div></div><Photo src={FACILITY_IMAGE} alt="Nexus Facility Group vehicle and industrial facility support in Melbourne" /></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container"><SectionHeading>Industrial Facilities We Clean</SectionHeading><div className="max-w-4xl"><Body>Every industrial site operates differently. Our cleaning programs are built around the layout, activity levels and agreed requirements of your premises.</Body></div><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{facilityTypes.map(([title, text]) => <article key={title} className="border p-7" style={panelStyle}><ShieldCheck className="mb-5 h-7 w-7" style={{ color: "oklch(0.62 0.22 230)" }} /><Subheading>{title}</Subheading><Body>{text}</Body></article>)}</div></div></section>

      <section className="border-b py-20" style={sectionStyle}><div className="container"><SectionHeading>What’s Included in Our Industrial &amp; Warehouse Cleaning Services?</SectionHeading><div className="max-w-4xl"><Body>We build the cleaning scope around your facility rather than applying one checklist to every site. Depending on your requirements, your program may include the following.</Body></div><div className="mt-12 grid gap-5 md:grid-cols-2">{capabilities.map(([title, text]) => <article key={title} className="border p-7" style={darkPanelStyle}><Subheading>{title}</Subheading><Body>{text}</Body></article>)}</div><div className="mt-12 grid gap-5 md:grid-cols-2"><Photo src={FLOOR_IMAGE} alt="Industrial floor maintenance using professional floor-care equipment" className="h-64 md:h-80" /><Photo src={OPERATIONS_IMAGE} alt="Commercial facility operations area requiring coordinated cleaning support" className="h-64 md:h-80" /></div></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center"><div><SectionHeading>Cleaning Schedules Built Around Your Business</SectionHeading><div className="space-y-5"><Body>A warehouse or factory cannot always stop just because cleaning needs to happen. That is why we discuss your operating hours, access arrangements and busy periods before building your schedule.</Body><div className="grid gap-5 md:grid-cols-3"><div><Subheading>Regular Contract Cleaning</Subheading><Body>Ongoing programs for consistent maintenance of floors, shared spaces, offices and amenities.</Body></div><div><Subheading>Scheduled Deep Cleaning</Subheading><Body>Periodic cleaning during quieter operating periods, planned maintenance or scheduled shutdowns.</Body></div><div><Subheading>Flexible Cleaning Arrangements</Subheading><Body>Times and frequencies discussed around shift patterns, site access and operational requirements, subject to team availability.</Body></div></div><Body>The right frequency depends on your facility size, activity levels, surface types and the areas in scope.</Body><EnquiryFormDialog mode="commercial" triggerLabel="Discuss Your Cleaning Requirements" /></div></div><Photo src={HERO_IMAGE} alt="Warehouse cleaning equipment operating in a quiet industrial facility" className="h-80 md:h-[440px]" /></div></section>

      <section className="border-b py-20" style={sectionStyle}><div className="container grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start"><div><SectionHeading>A Cleaning Approach That Respects Your Site Requirements</SectionHeading><div className="space-y-5"><Body>Industrial workplaces need careful coordination between cleaning personnel, site management and daily operations. Before work begins, we discuss the areas to be cleaned, site access, relevant safety requirements and any operational restrictions.</Body><Body>Our arrangements can address:</Body><ul className="grid gap-3 sm:grid-cols-2">{["Site inductions and access requirements", "Pedestrian routes and vehicle movement", "Restricted areas and operating machinery", "Suitable cleaning products and equipment", "Agreed cleaning times and responsibilities", "Communication with site representatives"].map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed" style={{ color: "oklch(0.78 0.05 230)" }}><CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: "oklch(0.62 0.22 230)" }} />{item}</li>)}</ul></div></div><div className="border p-7" style={panelStyle}><Subheading>Specialist &amp; Hazardous Cleaning Requirements</Subheading><Body>Routine industrial cleaning does not automatically include hazardous-material removal, asbestos removal, chemical spill response, confined-space cleaning or specialist machinery cleaning. These requirements must be identified before work begins and assessed separately. Where specialist qualifications or licensed contractors are required, the appropriate arrangements must be made.</Body></div></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container"><SectionHeading>From First Enquiry to Ongoing Cleaning Support</SectionHeading><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">{[["Tell Us About Your Facility", "Contact our team with your location, facility type, approximate size and cleaning requirements."], ["Site Discussion", "We discuss layout, surfaces, access arrangements, operating hours and the areas to be cleaned."], ["Tailored Cleaning Proposal", "We prepare a proposed scope, schedule and quote based on the agreed requirements."], ["Service Coordination", "Once approved, we coordinate arrangements with your nominated site representative."], ["Ongoing Communication", "We stay in touch about service requirements, feedback and any changes to the agreed scope."]].map(([title, text], index) => <article key={title} className="border p-6" style={panelStyle}><div className="mb-5 flex h-9 w-9 items-center justify-center rounded-full text-sm font-black" style={{ background: "oklch(0.62 0.22 230)", color: "oklch(0.10 0.05 245)" }}>{index + 1}</div><Subheading>{title}</Subheading><Body>{text}</Body></article>)}</div></div></section>

      <section className="border-b py-20" style={sectionStyle}><div className="container"><SectionHeading>Why Choose Nexus Facility Group?</SectionHeading><div className="max-w-4xl space-y-5"><Body>Choosing an industrial cleaning company is about more than comparing prices. You need a team that understands your facility, communicates clearly and works within your operational requirements.</Body></div><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{[["Practical Cleaning Schedules", "Cleaning arrangements that take your operating hours and access requirements into account."], ["Professional Cleaning Personnel", "Cleaning personnel working within agreed site requirements."], ["Professional Equipment", "Equipment selected to suit the agreed tasks and surfaces."], ["Tailored Service Scope", "Cleaning arrangements built around your facility's needs."], ["Clear Communication", "Straightforward communication about service arrangements and requirements."], ["Melbourne-Based Support", "Based in Clyde North, with a focus on Melbourne's south-eastern suburbs."]].map(([title, text]) => <article key={title} className="border p-7" style={darkPanelStyle}><CheckCircle2 className="mb-5 h-7 w-7" style={{ color: "oklch(0.62 0.22 230)" }} /><Subheading>{title}</Subheading><Body>{text}</Body></article>)}</div></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container"><SectionHeading>Industrial &amp; Warehouse Cleaning Across South East Melbourne</SectionHeading><div className="max-w-4xl space-y-5"><Body>Based in Clyde North, Nexus Facility Group supports businesses seeking industrial and warehouse cleaning across Melbourne's south-east, including the Casey and Cardinia regions. Other industrial locations can be assessed according to project requirements, travel and cleaning schedules.</Body><Body>Whether you manage a local warehouse, manufacturing facility or commercial industrial property, contact our team to discuss availability at your site.</Body></div><div className="mt-12 border p-7" style={panelStyle}><Subheading>Industrial Cleaning Near Your Business</Subheading><Body>Clyde North · Clyde · Cranbourne · Pakenham · Berwick · Officer · Dandenong South · Hallam · Lynbrook</Body><Body>Contact us to confirm service availability in your suburb.</Body><div className="mt-7"><Link href="/areas" className="inline-flex items-center gap-2 px-7 py-4 text-sm font-bold uppercase tracking-wider" style={{ background: "oklch(0.62 0.22 230)", color: "oklch(0.10 0.05 245)", fontFamily: "'Barlow Condensed', sans-serif" }}>View Our Service Areas <ArrowRight className="h-4 w-4" /></Link></div></div></div></section>

      <section className="border-b py-20" style={sectionStyle}><div className="container grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start"><div><SectionHeading>How Much Does Industrial &amp; Warehouse Cleaning Cost in Melbourne?</SectionHeading><div className="space-y-5"><Body>Industrial cleaning costs depend on the size of your facility, the tasks required, the condition of the surfaces and the frequency of service. A small warehouse with regular maintenance needs will have a different scope from a large manufacturing or distribution facility.</Body><Subheading>What Determines Your Cleaning Quote?</Subheading><div className="overflow-hidden border" style={{ borderColor: "oklch(0.62 0.22 230 / 0.25)" }}><table className="w-full text-left text-sm"><thead><tr style={{ background: "oklch(0.62 0.22 230 / 0.14)" }}><th className="px-4 py-3 font-bold" style={{ color: "oklch(0.95 0.01 240)" }}>Factor</th><th className="px-4 py-3 font-bold" style={{ color: "oklch(0.95 0.01 240)" }}>What we consider</th></tr></thead><tbody>{quoteFactors.map(([factor, consideration]) => <tr key={factor} className="border-t" style={{ borderColor: "oklch(0.75 0.18 210 / 0.12)" }}><td className="px-4 py-3 font-semibold" style={{ color: "oklch(0.82 0.04 230)" }}>{factor}</td><td className="px-4 py-3" style={{ color: "oklch(0.74 0.05 230)" }}>{consideration}</td></tr>)}</tbody></table></div><Body>Rather than quote a generic price that may not suit your site, we recommend discussing your facility with our team so we can prepare a suitable proposal.</Body><p className="text-sm" style={{ color: "oklch(0.74 0.05 230)" }}>For broader service information, see our <Link href="/pricing" className="underline" style={{ color: "oklch(0.62 0.22 230)" }}>Pricing page</Link>.</p></div></div><div className="border p-7" style={panelStyle}><h3 className="mb-4 text-2xl font-black uppercase" style={{ color: "oklch(0.95 0.01 240)", fontFamily: "'Barlow Condensed', sans-serif" }}>Request a Tailored Quote</h3><p className="mb-6 text-sm leading-relaxed" style={{ color: "oklch(0.74 0.05 230)" }}>Tell us about your facility, approximate size, schedule and requirements.</p><EnquiryFormDialog mode="commercial" triggerLabel="Request a Tailored Quote" /></div></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div><SectionHeading>Industrial Cleaning Support for Facility Managers &amp; Contractors</SectionHeading><div className="space-y-5"><Body>Nexus Facility Group works with direct clients and supports facility management providers, commercial cleaning companies and contractors through subcontracting arrangements. If you manage multiple industrial properties or need extra support on an existing contract, we welcome a conversation.</Body><Body>Our focus is clearly defined responsibilities, coordinated cleaning arrangements and professional communication.</Body><EnquiryFormDialog mode="partner" triggerLabel="Partner With Us" /></div></div><Photo src={FACILITY_IMAGE} alt="Facility management and industrial cleaning support discussion in Melbourne" /></div></section>

      <section className="border-b py-20" style={sectionStyle}><div className="container"><SectionHeading>Related Commercial &amp; Specialist Cleaning Services</SectionHeading><div className="grid gap-5 md:grid-cols-2">{[["Commercial Cleaning", "Cleaning programs for commercial properties and shared workplaces.", "/commercial-cleaning-melbourne", "Explore Commercial Cleaning"], ["Office Cleaning", "Regular cleaning for administration offices and workplace facilities.", "/office-cleaning-melbourne", "Explore Office Cleaning"], ["Floor Stripping, Sealing & Polishing", "Specialist floor care for suitable commercial surfaces.", "/services", "Explore Floor Care"], ["Builders & Post-Construction", "Dust, residue and construction clean-up for handovers and make-goods.", "/services", "Explore Post-Construction Cleaning"]].map(([title, text, href, label]) => <article key={title} className="border p-7" style={darkPanelStyle}><Subheading>{title}</Subheading><Body>{text}</Body><Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider" style={{ color: "oklch(0.62 0.22 230)", fontFamily: "'Barlow Condensed', sans-serif" }}>{label} <ArrowRight className="h-4 w-4" /></Link></article>)}</div></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container"><SectionHeading>Frequently Asked Questions About Industrial Cleaning</SectionHeading><div className="grid gap-4 md:grid-cols-2">{faqs.map(([question, answer]) => <details key={question} className="group border p-6" style={panelStyle}><summary className="flex cursor-pointer list-none items-start justify-between gap-4 pr-1"><span className="text-xl font-black uppercase" style={{ color: "oklch(0.95 0.01 240)", fontFamily: "'Barlow Condensed', sans-serif" }}>{question}</span><ChevronDown className="mt-1 h-5 w-5 shrink-0 transition-transform group-open:rotate-180" style={{ color: "oklch(0.62 0.22 230)" }} /></summary><p className="mt-4 leading-relaxed" style={{ color: "oklch(0.74 0.05 230)" }}>{answer}</p></details>)}</div></div></section>

      <section className="py-20" style={{ background: "oklch(0.08 0.04 245)" }}><div className="container text-center"><SectionHeading>Need a Reliable Industrial Cleaning Partner?</SectionHeading><div className="mx-auto max-w-3xl space-y-4"><Body>Tell us about your warehouse, factory or industrial facility. We'll work with you to understand your cleaning requirements and prepare a suitable proposal.</Body></div><div className="mx-auto mt-9 grid max-w-xl gap-2 text-sm" style={{ color: "oklch(0.78 0.05 230)" }}><div>Based in Clyde North · Supporting South East Melbourne businesses</div><a href="tel:+61477376440" className="hover:underline">{PHONE}</a><a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a></div><div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"><EnquiryFormDialog mode="commercial" triggerLabel="Request a Quote" /><EnquiryFormDialog mode="partner" triggerLabel="Partner With Us" /></div></div></section>
    </div>
  );
}
