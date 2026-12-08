import { useEffect, useMemo, useState } from "react";

/* =========================================================
   MORELAND PROPERTIES — REDESIGNED EDITION
   Replace the sample property photos/details in LISTINGS
   with the client's actual inventory before publishing.
========================================================= */

const CO = {
  name: "Moreland Properties Nig. Ltd",
  logo: "/logo.png",
  hero: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90",
  about: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
  // WhatsApp enquiries go to the number ending in 6710.
  phones: ["+234 806 857 6710"],
  whatsapp: "2348068576710",
  email: "",
  address: "34 Fashirno Street (back of Zenith Bank, First Gate Mazamaza), Maza Maza, Lagos",
  hours: "Monday–Saturday, 9:00 AM – 5:00 PM",
  facebookName: "Moreland Properties",
  socials: {
    Instagram: "https://instagram.com/morelandprops",
    Facebook: "",
  },
  aboutText:
    "Moreland Properties Nig. Ltd helps individuals, families and investors across Nigeria buy, sell and invest in property with confidence. From your first plot of land to a premium home, we guide every step — viewing, pricing, documentation and handover.",
  mission:
    "To help our clients build lasting wealth through verified, fairly priced properties and honest guidance at every step.",
  vision:
    "To be Nigeria's most trusted real estate company, known for transparency, quality and results.",
};

const SERVICES = [
  {
    no: "01",
    title: "Land acquisition",
    text: "Find land opportunities and get support through the acquisition process.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
  },
  {
    no: "02",
    title: "House rentals",
    text: "Explore residential rental options suited to your needs and budget.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    no: "03",
    title: "Hotels",
    text: "Get assistance finding hotel accommodation for your stay.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
  },
  {
    no: "04",
    title: "Office spaces",
    text: "Discover office spaces for businesses, teams and professional operations.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  },
];

const LISTINGS = [
  {
    id: "l1", kind: "House", title: "4-Bedroom Contemporary Duplex",
    location: "Lekki Phase 1, Lagos", price: "₦185,000,000",
    type: "Detached duplex", beds: 4, baths: 5, size: "420 sqm",
    status: "For sale",
    video: "", // Optional: add a local video path, e.g. "/videos/lekki-tour.mp4"
    desc: "A modern duplex with a stone-clad front, open-plan living areas, a fitted kitchen and a private garden. Gated estate with 24-hour security and steady power.",
    features: ["Boys' quarters", "Fitted kitchen", "Ample parking", "24-hour security", "Backup power"],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a1?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
    ],
  },
  {
    id: "l2", kind: "House", title: "3-Bedroom Terrace Home",
    location: "Ajah, Lagos", price: "₦95,000,000",
    type: "Terrace house", beds: 3, baths: 4, size: "260 sqm",
    status: "For sale",
    video: "", // Optional: add a local video path, e.g. "/videos/lekki-tour.mp4"
    desc: "A well-finished terrace in a quiet, fast-developing neighbourhood. Bright rooms, good storage and a short drive to the main road.",
    features: ["Tiled floors", "Fitted wardrobes", "Parking space", "Water supply", "Gated estate"],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=85",
    ],
  },
  {
    id: "l3", kind: "Land", title: "Residential Land — 600 sqm",
    location: "Ibeju-Lekki, Lagos", price: "₦18,500,000",
    type: "Residential land", beds: null, baths: null, size: "600 sqm",
    status: "For sale",
    video: "", // Optional: add a local video path, e.g. "/videos/lekki-tour.mp4"
    desc: "A dry, flat plot in a growing corridor, ready for development. Survey plan and allocation documents available on request.",
    features: ["Dry land", "Survey plan", "Easy access road", "Flexible payment plan"],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1400&q=85",
    ],
  },
];

const GREEN = "#9BEA57";
const wa = (message) =>
  `https://wa.me/${CO.whatsapp}?text=${encodeURIComponent(message)}`;
const tel = (phone) => `tel:${phone.replace(/[^+\d]/g, "")}`;

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="inline-block text-xl transition-transform group-hover:translate-x-1">{diagonal ? "↗" : "→"}</span>;
}

function Brand({ light = true }) {
  return (
    <a href="#home" className="flex items-center gap-2" aria-label={CO.name}>
      <img
        src={CO.logo}
        alt={CO.name}
        className={`h-11 w-auto max-w-[170px] object-contain ${light ? "" : "brightness-0"}`}
        onError={(e) => { e.currentTarget.style.display = "none"; }}
      />
      <span className="hidden text-[11px] font-bold uppercase leading-tight tracking-[.18em] text-white sm:block">
        Moreland<br /><span style={{ color: GREEN }}>Properties</span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [["About", "#about"], ["Services", "#services"], ["Properties", "#properties"], ["Contact", "#contact"]];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-white/10 bg-[#080B09]/95 shadow-xl backdrop-blur-xl" : "border-white/10 bg-[#080B09]/35 backdrop-blur-sm"}`}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Brand />
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-[11px] font-semibold uppercase tracking-[.18em] text-white/75 transition hover:text-[#9BEA57]">{label}</a>
          ))}
        </nav>
        <a href={wa("Hello Moreland Properties, I would like to make an enquiry.")} target="_blank" rel="noreferrer" className="hidden items-center gap-3 bg-[#9BEA57] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[.13em] text-[#10170D] transition hover:bg-white lg:inline-flex">
          Book inspection <Arrow diagonal />
        </a>
        <button onClick={() => setMenuOpen(!menuOpen)} className="border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white lg:hidden" aria-expanded={menuOpen}>
          {menuOpen ? "Close ×" : "Menu +"}
        </button>
      </div>
      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#080B09] px-6 py-5 lg:hidden">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-4 text-sm uppercase tracking-widest text-white">{label}</a>)}
          <a href={wa("Hello Moreland Properties, I would like to make an enquiry.")} className="mt-5 inline-flex bg-[#9BEA57] px-5 py-3 text-xs font-bold uppercase tracking-widest text-black">Book inspection ↗</a>
        </nav>
      )}
    </header>
  );
}

function Eyebrow({ children, light = true }) {
  return <p className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.28em] ${light ? "text-[#9BEA57]" : "text-[#4D8F27]"}`}><span className="h-px w-8 bg-current" />{children}</p>;
}

function Hero() {
  return (
    <section id="home" className="reveal relative flex min-h-[780px] items-center overflow-hidden bg-[#080B09] pt-24 sm:min-h-[850px]">
      <img src={CO.hero} alt="Contemporary luxury architecture" className="absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050806] via-[#050806]/85 to-[#050806]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080B09] via-transparent to-[#080B09]/30" />
      <div className="absolute right-[-10%] top-[20%] h-[460px] w-[460px] rounded-full bg-[#9BEA57]/10 blur-[130px]" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-36 pt-28 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <Eyebrow>Real estate · Nigeria</Eyebrow>
          <h1 className="max-w-4xl text-5xl font-medium leading-[1.03] tracking-[-.055em] text-white sm:text-7xl lg:text-[92px]">
            Find a place to
            <span className="block font-semibold" style={{ color: GREEN }}>belong. Build</span>
            <span className="block">a future to own.</span>
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Property decisions deserve clarity. Discover homes, land and investment opportunities with a team that puts your confidence first.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#properties" className="group inline-flex items-center gap-7 bg-[#9BEA57] px-6 py-4 text-xs font-extrabold uppercase tracking-[.12em] text-[#10170D] transition hover:bg-white">Explore properties <Arrow diagonal /></a>
            <a href={wa("Hello Moreland Properties, I would like to speak with an agent.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-white/35 px-6 py-4 text-xs font-bold uppercase tracking-[.12em] text-white transition hover:border-[#9BEA57] hover:text-[#9BEA57]">Talk to an agent <Arrow /></a>
          </div>
        </div>
        <div className="mt-24 grid max-w-3xl grid-cols-2 gap-7 border-t border-white/20 pt-7 sm:grid-cols-3">
          {[["01", "Personal guidance"], ["02", "Property due diligence"], ["03", "Support to handover"]].map(([n, t]) => (
            <div key={n}><span className="text-xs font-bold" style={{ color: GREEN }}>{n}</span><p className="mt-2 text-xs uppercase tracking-[.13em] text-white/65">{t}</p></div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-9 right-8 hidden items-center gap-4 text-[9px] uppercase tracking-[.25em] text-white/45 md:flex"><span className="h-px w-14 bg-white/40" /> Scroll to explore</div>
    </section>
  );
}

function Intro() {
  return (
    <section id="about" className="reveal bg-[#F1F2EE] py-24 text-[#151914] sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-24 lg:px-12">
        <div className="relative">
          <img src={CO.about} alt="Contemporary residential architecture" className="h-[430px] w-full object-cover sm:h-[570px]" />
          <div className="absolute -bottom-7 right-0 max-w-[230px] bg-[#9BEA57] p-6 sm:-right-7">
            <p className="text-3xl font-semibold tracking-tight">Property.</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight">With purpose.</p>
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[.18em]">The Moreland approach</p>
          </div>
        </div>
        <div className="lg:py-8">
          <Eyebrow light>About Moreland</Eyebrow>
          <h2 className="max-w-2xl text-4xl font-medium leading-[1.08] tracking-[-.045em] sm:text-6xl">A better property journey starts with <span className="text-[#4D8F27]">the right people.</span></h2>
          <p className="mt-8 max-w-xl text-sm leading-8 text-black/65 sm:text-base">{CO.aboutText}</p>
          <div className="mt-10 grid gap-7 border-t border-black/15 pt-7 sm:grid-cols-2">
            <div><p className="text-xs font-extrabold uppercase tracking-[.16em]">Our mission</p><p className="mt-3 text-sm leading-7 text-black/60">{CO.mission}</p></div>
            <div><p className="text-xs font-extrabold uppercase tracking-[.16em]">Our vision</p><p className="mt-3 text-sm leading-7 text-black/60">{CO.vision}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="reveal bg-[#080B09] py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div><Eyebrow>What we do</Eyebrow><h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-.045em] sm:text-6xl">Creating value through <span style={{ color: GREEN }}>every move.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-white/50">From the first conversation to the final key handover, we bring clarity and care to every stage of your property journey.</p>
        </div>
        <div className="mt-16 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.no} className="reveal-item group">
              <div className="relative overflow-hidden">
                <img src={s.image} alt={s.title} loading="lazy" className="h-56 w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 bg-[#9BEA57] px-3 py-2 text-xs font-black text-black">{s.no}</span>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-white/20 py-6">
                <div><h3 className="text-xl font-medium tracking-tight">{s.title}</h3><p className="mt-3 max-w-sm text-sm leading-7 text-white/50">{s.text}</p></div>
                <span className="text-xl text-[#9BEA57] transition group-hover:translate-x-1">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PropertyModal({ property, onClose }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-black/85 p-3 backdrop-blur-sm sm:p-8" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="mx-auto my-5 grid max-w-6xl overflow-hidden bg-[#F1F2EE] text-[#151914] lg:grid-cols-2">
        <div className="bg-black p-3 sm:p-5">
          <img src={property.images[active]} alt={property.title} className="h-[300px] w-full object-cover sm:h-[480px]" />
          <div className="mt-3 flex gap-2 overflow-x-auto">{property.images.map((src, i) => <button key={src} onClick={() => setActive(i)} className={`shrink-0 border-2 ${i === active ? "border-[#9BEA57]" : "border-transparent"}`}><img src={src} alt="" className="h-16 w-24 object-cover" /></button>)}</div>
          {property.video && (
            <video src={property.video} controls playsInline className="mt-5 aspect-video w-full bg-black" aria-label={`${property.title} property tour`} />
          )}
        </div>
        <div className="p-6 sm:p-10">
          <div className="flex justify-between gap-4"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#4D8F27]">{property.status}</p><button onClick={onClose} className="text-sm font-bold">Close ×</button></div>
          <p className="mt-5 text-3xl font-semibold tracking-tight">{property.price}</p>
          <h2 className="mt-2 text-2xl font-medium">{property.title}</h2>
          <p className="mt-2 text-sm text-black/55">{property.location}</p>
          <div className="mt-7 grid grid-cols-2 gap-4 border-y border-black/15 py-5 text-sm">
            <div><span className="text-black/45">Property type</span><p className="mt-1 font-semibold">{property.type}</p></div>
            {property.beds && <div><span className="text-black/45">Bedrooms</span><p className="mt-1 font-semibold">{property.beds}</p></div>}
            {property.baths && <div><span className="text-black/45">Bathrooms</span><p className="mt-1 font-semibold">{property.baths}</p></div>}
            <div><span className="text-black/45">Land size</span><p className="mt-1 font-semibold">{property.size}</p></div>
          </div>
          <p className="mt-6 text-sm leading-7 text-black/65">{property.desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">{property.features.map((f) => <span key={f} className="bg-black/5 px-3 py-2 text-xs">{f}</span>)}</div>
          <a href={wa(`Hello Moreland Properties, I am interested in ${property.title} at ${property.location} (${property.price}). Please share more details.`)} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-full items-center justify-center gap-4 bg-[#9BEA57] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-black hover:bg-[#86D747]">Enquire about this property ↗</a>
        </div>
      </div>
    </div>
  );
}

function Properties() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => LISTINGS.filter((p) => (filter === "All" || p.kind === filter) && p.location.toLowerCase().includes(query.toLowerCase().trim())), [filter, query]);
  return (
    <section id="properties" className="reveal bg-[#F1F2EE] py-24 text-[#151914] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div><Eyebrow light>Selected properties</Eyebrow><h2 className="text-4xl font-medium tracking-[-.045em] sm:text-6xl">Spaces worth <span className="text-[#4D8F27]">coming home to.</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-black/55">Explore a selection of homes and land opportunities. Select a listing to view more details.</p></div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search location..." className="min-w-0 border border-black/20 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#4D8F27] sm:w-52" />
            <div className="flex gap-1">{["All", "House", "Land"].map((f) => <button key={f} onClick={() => setFilter(f)} className={`px-4 py-3 text-xs font-bold uppercase tracking-wider ${filter === f ? "bg-[#111710] text-white" : "bg-black/5 text-black/60 hover:bg-black/10"}`}>{f === "House" ? "Houses" : f}</button>)}</div>
          </div>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, index) => (
            <button key={p.id} onClick={() => setSelected(p)} className="reveal-item group text-left">
              <div className="relative overflow-hidden bg-black">
                <img src={p.images[0]} alt={p.title} loading="lazy" className="h-[290px] w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 bg-[#9BEA57] px-3 py-2 text-[10px] font-extrabold uppercase tracking-widest text-black">{p.status}</span>
                <span className="absolute bottom-4 right-4 bg-[#080B09]/90 px-4 py-3 text-sm font-semibold text-white">{p.price}</span>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-black/20 py-5">
                <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#4D8F27]">0{index + 1} / {p.kind}</p><h3 className="mt-2 text-lg font-semibold tracking-tight">{p.title}</h3><p className="mt-2 text-xs text-black/50">{p.location}</p><p className="mt-4 text-xs text-black/55">{p.beds ? `${p.beds} beds  ·  ${p.baths} baths  ·  ` : ""}{p.size}</p></div>
                <span className="mt-2 text-xl transition group-hover:translate-x-1">↗</span>
              </div>
            </button>
          ))}
        </div>
        {filtered.length === 0 && <div className="mt-12 border border-black/15 p-10 text-center"><p>No properties match your search.</p><button onClick={() => { setFilter("All"); setQuery(""); }} className="mt-4 text-sm font-bold text-[#4D8F27] underline">Clear filters</button></div>}
      </div>
      {selected && <PropertyModal property={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function Trust() {
  const values = [
    ["01", "Verified information", "We prioritise property checks and documentation before you make a decision."],
    ["02", "Clear conversations", "Straightforward pricing and honest guidance, without unnecessary surprises."],
    ["03", "Support that stays", "We guide you through viewing, paperwork, handover and the next steps."],
  ];
  return (
    <section className="reveal relative overflow-hidden bg-[#101710] py-24 text-white sm:py-32">
      <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-[#9BEA57]/10 blur-[110px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl py-6 text-center"><Eyebrow>Why Moreland</Eyebrow><h2 className="text-4xl font-medium leading-tight tracking-[-.045em] sm:text-6xl">Thoughtful property decisions. <span style={{ color: GREEN }}>Confidence that lasts.</span></h2><p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">A property is more than a purchase. It is a place to live, a future to shape and an investment to protect.</p></div>
        <div className="mt-16 grid gap-px bg-white/15 md:grid-cols-3">
          {values.map(([n, title, desc]) => <div key={n} className="bg-[#101710] p-8 sm:p-10"><p className="text-xs font-bold" style={{ color: GREEN }}>{n}</p><h3 className="mt-9 text-xl font-medium">{title}</h3><p className="mt-4 text-sm leading-7 text-white/50">{desc}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="reveal relative overflow-hidden bg-[#9BEA57] py-20 text-[#10170D] sm:py-28">
      <div className="absolute -right-20 -top-36 h-[450px] w-[450px] rounded-full border border-black/10" />
      <div className="relative mx-auto flex max-w-[1440px] flex-col justify-between gap-9 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-12">
        <div><Eyebrow light>Let's get moving</Eyebrow><h2 className="max-w-3xl text-5xl font-semibold leading-[1.03] tracking-[-.055em] sm:text-7xl">Your next chapter starts with a conversation.</h2></div>
        <a href={wa("Hello Moreland Properties, I would like to discuss my property needs.")} target="_blank" rel="noreferrer" className="group inline-flex shrink-0 items-center justify-between gap-10 border border-black/40 px-6 py-5 text-xs font-extrabold uppercase tracking-[.14em] transition hover:bg-black hover:text-white">Speak to our team <Arrow diagonal /></a>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const update = (key) => (e) => setForm((old) => ({ ...old, [key]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    window.open(wa(`Hello Moreland Properties, my name is ${form.name}. My phone number is ${form.phone}. ${form.message}`), "_blank", "noopener,noreferrer");
  };
  const field = "mt-2 w-full border border-white/20 bg-white/[.04] px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#9BEA57]";
  return (
    <section id="contact" className="reveal bg-[#080B09] py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-12">
        <div><Eyebrow>Get in touch</Eyebrow><h2 className="max-w-xl text-5xl font-medium leading-[1.05] tracking-[-.05em] sm:text-7xl">Let's find the <span style={{ color: GREEN }}>right place</span> for you.</h2><p className="mt-7 max-w-md text-sm leading-7 text-white/50">Tell us what you are looking for. Our team will be happy to help you take the next step.</p>
          <div className="mt-12 space-y-7 border-t border-white/15 pt-8">
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">Call us</p>{CO.phones.map((p) => <a key={p} href={tel(p)} className="mt-2 block text-lg text-white/85 hover:text-[#9BEA57]">{p}</a>)}</div>
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">WhatsApp enquiries</p><a href={wa("Hello Moreland Properties, I would like to make an enquiry.")} target="_blank" rel="noreferrer" className="mt-2 inline-block text-lg text-white/85 hover:text-[#9BEA57]">+234 806 857 6710 ↗</a></div>
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">Office</p><p className="mt-2 max-w-sm text-sm leading-7 text-white/65">{CO.address}</p></div>
            <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">Business hours</p><p className="mt-2 text-sm leading-7 text-white/65">{CO.hours}</p></div>
            {CO.email && <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">Email</p><a href={`mailto:${CO.email}`} className="mt-2 inline-block text-white/75">{CO.email}</a></div>}
          </div>
        </div>
        <form onSubmit={submit} className="border border-white/15 bg-white/[.025] p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9BEA57]">Send an enquiry</p>
          <label className="mt-8 block text-xs font-semibold text-white/70">Full name<input required value={form.name} onChange={update("name")} className={field} placeholder="Your name" /></label>
          <label className="mt-6 block text-xs font-semibold text-white/70">Phone number<input required type="tel" value={form.phone} onChange={update("phone")} className={field} placeholder="+234 ..." /></label>
          <label className="mt-6 block text-xs font-semibold text-white/70">How can we help?<textarea required rows={5} value={form.message} onChange={update("message")} className={field} placeholder="Tell us about the property you have in mind..." /></label>
          <button className="mt-8 flex w-full items-center justify-between bg-[#9BEA57] px-6 py-5 text-xs font-extrabold uppercase tracking-[.15em] text-black transition hover:bg-white">Send via WhatsApp <Arrow diagonal /></button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050706] py-12 text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr] lg:px-12">
        <div><Brand /><p className="mt-6 max-w-xs text-xs leading-6 text-white/40">Helping you find the right property and move forward with confidence.</p></div>
        <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">Explore</p><div className="mt-5 grid grid-cols-2 gap-4 text-xs text-white/60"><a href="#about" className="hover:text-white">About</a><a href="#services" className="hover:text-white">Services</a><a href="#properties" className="hover:text-white">Properties</a><a href="#contact" className="hover:text-white">Contact</a></div></div>
        <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9BEA57]">Connect</p><div className="mt-5 space-y-3 text-xs text-white/60">{CO.phones.map((p) => <a key={p} href={tel(p)} className="block hover:text-white">{p}</a>)}{Object.entries(CO.socials).filter(([, url]) => url).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className="mr-4 inline-block hover:text-white">{name}</a>)}<span className="block">Facebook: {CO.facebookName}</span></div></div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-3 border-t border-white/10 px-5 pt-6 text-[10px] uppercase tracking-[.13em] text-white/30 sm:px-8 md:flex-row md:justify-between lg:px-12"><p>© {new Date().getFullYear()} {CO.name}. All rights reserved.</p><p>Property with purpose.</p></div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    // Reveal elements as they enter the viewport. Removing the class when
    // they leave lets the animation replay when the visitor scrolls upward.
    const targets = document.querySelectorAll(".reveal, .reveal-item");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);
  return (
    <div className="min-h-screen bg-[#080B09]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap'); body{font-family:'DM Sans',sans-serif} h1,h2,h3{font-family:'Manrope','DM Sans',sans-serif} ::selection{background:#9BEA57;color:#080B09} :focus-visible{outline:2px solid #9BEA57;outline-offset:4px}
      .reveal,.reveal-item{opacity:0;transform:translateY(38px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
      .reveal.is-visible,.reveal-item.is-visible{opacity:1;transform:translateY(0)}
      .reveal-item:nth-child(2){transition-delay:.10s}.reveal-item:nth-child(3){transition-delay:.18s}.reveal-item:nth-child(4){transition-delay:.12s}.reveal-item:nth-child(5){transition-delay:.20s}.reveal-item:nth-child(6){transition-delay:.28s}
      @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}.reveal,.reveal-item{opacity:1;transform:none;transition:none!important}*,*::before,*::after{animation-duration:.01ms!important}}`}</style>
      <Header />
      <main><Hero /><Intro /><Services /><Properties /><Trust /><CTA /><Contact /></main>
      <Footer />
      <a href={wa("Hello Moreland Properties, I would like to make an enquiry.")} target="_blank" rel="noreferrer" aria-label="Chat with Moreland Properties on WhatsApp" className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#9BEA57] text-2xl text-black shadow-2xl transition hover:scale-110">◉</a>
    </div>
  );
}
