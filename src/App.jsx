import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import logoUrl from "./assets/brand/logo.jpg";

// Goodman's own photography
import krugerElephants from "./assets/photos/kruger-elephants.jpg";
import krugerGamedrive from "./assets/photos/kruger-gamedrive.jpg";
import panoramaCanyon from "./assets/photos/panorama-canyon.jpg";
import villageTourImg from "./assets/photos/village-tour.jpg";
import guest1 from "./assets/photos/guest-1.jpg";
import guest2 from "./assets/photos/guest-2.jpg";
import guest3 from "./assets/photos/guest-3.jpg";
import guest4 from "./assets/photos/guest-4.jpg";
import guest5 from "./assets/photos/guest-5.jpg";
import guest6 from "./assets/photos/guest-6.jpg";
import guest7 from "./assets/photos/guest-7.jpg";
import guest8 from "./assets/photos/guest-8.jpg";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Camera,
  Clock,
  Users,
  Compass,
  Sun,
  Footprints,
  ArrowRight,
  Star,
  Quote,
  Check,
  Ship,
  Mountain,
  Binoculars,
  Car,
  Heart,
  Wind,
  Home,
} from "lucide-react";
import "./App.css";

/* ---------- Data ---------- */

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#tours", label: "Safaris" },
  { href: "#gallery", label: "Gallery" },
  { href: "#stories", label: "Stories" },
  { href: "#contact", label: "Book" },
];

const TOURS = [
  {
    icon: Sun,
    name: "Kruger Full-Day Safari",
    duration: "10–12 hours",
    group: "1–7 guests",
    blurb:
      "A sunrise-to-sunset journey through the heart of Kruger National Park. We follow the herds, read the tracks and find the Big Five at their most active.",
    includes: ["Park fees", "Hot breakfast & lunch", "Hotel pickup"],
    image: krugerElephants,
  },
  {
    icon: Compass,
    name: "Kruger Half-Day Safari",
    duration: "5–6 hours",
    group: "1–7 guests",
    blurb:
      "A focused morning or afternoon drive through the central Kruger plains. Ideal for first-timers or families with limited time.",
    includes: ["Park fees", "Refreshments", "Local pickup"],
    image: krugerGamedrive,
  },
  {
    icon: Ship,
    name: "Blyde Boat Safari",
    duration: "Half day",
    group: "1–7 guests",
    blurb:
      "Cruise the still waters of the Blyde River Canyon — the world's largest green canyon. Vertical cliffs, waterfalls, hippos and crocs from the deck.",
    includes: ["Boat ticket", "Local guide", "Refreshments"],
    image:
      "https://images.unsplash.com/photo-1565073624497-7e91b5cc3843?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Mountain,
    name: "Scenic Panorama Route",
    duration: "Full day",
    group: "1–7 guests",
    blurb:
      "God's Window, Blyde River Canyon, Bourke's Luck Potholes and the Three Rondavels. A full day along the most cinematic stretch of road in South Africa.",
    includes: ["All entry fees", "Lunch stop", "Hotel pickup"],
    image: panoramaCanyon,
  },
  {
    icon: Binoculars,
    name: "Manyeleti Game Drive",
    duration: "Half or full day",
    group: "1–7 guests",
    blurb:
      'A private reserve neighbouring the Kruger — "the place of stars." Off-road tracking, low traffic, and some of the finest leopard sightings in the lowveld.',
    includes: ["Reserve fees", "Open vehicle", "Refreshments"],
    image:
      "https://images.unsplash.com/photo-1612977885179-237dba4a2715?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Heart,
    name: "Jessica the Famous Hippo",
    duration: "2–3 hours",
    group: "1–7 guests",
    blurb:
      "Meet Jessica — the hand-raised hippo who lives among people in Hoedspruit. A gentle, unforgettable encounter with one of Africa's most iconic animals.",
    includes: ["Entry fee", "Guided visit", "Local pickup"],
    image:
      "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Footprints,
    name: "Guided Bush Walk",
    duration: "3–4 hours",
    group: "1–6 guests",
    blurb:
      "Step into the wilderness on foot with an armed guide. Read tracks, smell the wild sage, and feel the bush from the ground up.",
    includes: ["Armed ranger", "Light snacks", "Safety briefing"],
    image:
      "https://images.unsplash.com/photo-1521651201144-634f700b36ef?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Wind,
    name: "Hot Air Balloon Trip",
    duration: "Sunrise · 3–4 hours",
    group: "Couples & small groups",
    blurb:
      "Float above the lowveld at first light. Drift over rivers, riverine forest and grazing herds — then land for a champagne breakfast in the bush.",
    includes: ["Flight & briefing", "Champagne breakfast", "Hotel pickup"],
    image:
      "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Home,
    name: "Village Tour",
    duration: "Half day",
    group: "1–7 guests",
    blurb:
      "A respectful visit into a local community — meet a traditional healer, spend time at a village preschool, and share a story or two over tea.",
    includes: ["Healer visit", "Preschool visit", "Local guide"],
    image: villageTourImg,
  },
  {
    icon: Car,
    name: "Private Transfers",
    duration: "On request",
    group: "1–7 guests",
    blurb:
      "Door-to-door transfers between airports, lodges and reserves across the lowveld. Comfortable vehicle, safe driver, and Goodman's local knowledge along the way.",
    includes: ["Airport runs", "Lodge transfers", "Bottled water"],
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1400&q=80",
  },
];

const GALLERY = [
  { src: guest1, alt: "Goodman's guests at sunset after a Kruger game drive" },
  { src: guest2, alt: "A guest group beside the safari vehicle" },
  { src: guest3, alt: "A large guest group ready for the day's safari" },
  { src: guest4, alt: "A family on safari with Goodman" },
  { src: guest5, alt: "Guests celebrating at sunset by the safari vehicles" },
  { src: guest6, alt: "Guests taking in the Blyde River Canyon viewpoint" },
  { src: guest7, alt: "Guests meeting the community on a village tour" },
  { src: guest8, alt: "Guests visiting the village preschool" },
];

const TESTIMONIALS = [
  {
    quote:
      "Goodman has the eyes of a hawk and the patience of the bush itself. We saw four of the Big Five in a single morning — but more than that, he made us feel the place.",
    name: "Sarah & Tom",
    origin: "United Kingdom",
  },
  {
    quote:
      "The most knowledgeable guide we've ever had — anywhere in Africa. He turned a safari into a story we'll be telling for years.",
    name: "Lukas Meyer",
    origin: "Germany",
  },
  {
    quote:
      "Calm, kind, and absolutely brilliant with our kids. Goodman doesn't just point at animals — he teaches you how to see.",
    name: "The Bekker Family",
    origin: "Cape Town",
  },
];

/* ---------- Reusable bits ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    transition={{ delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const SectionLabel = ({ children }) => (
  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-bushveld-600 font-medium">
    <span className="h-px w-8 bg-bushveld-500/60" />
    {children}
  </span>
);

/* ---------- Sections ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bushveld-50/95 backdrop-blur-md border-b border-bushveld-200/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={logoUrl}
            alt="Goodman African Safari logo"
            className="h-12 w-12 rounded-full object-cover ring-1 ring-bushveld-200/40"
          />
          <span
            className={`hidden sm:inline font-display text-lg tracking-tight ${
              scrolled ? "text-ironwood-900" : "text-bushveld-50"
            }`}
          >
            Goodman <span className="italic font-light">African Safari</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm tracking-wide transition-colors ${
                scrolled
                  ? "text-ironwood-700 hover:text-bushveld-700"
                  : "text-bushveld-50/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className={`text-sm px-5 py-2.5 rounded-full transition-all ${
              scrolled
                ? "bg-bushveld-700 text-bushveld-50 hover:bg-bushveld-800"
                : "bg-bushveld-50 text-bushveld-900 hover:bg-white"
            }`}
          >
            Plan your safari
          </a>
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className={`md:hidden p-2 ${
            scrolled ? "text-ironwood-900" : "text-bushveld-50"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-bushveld-50 border-t border-bushveld-200/60">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-ironwood-800 text-base"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="bg-bushveld-700 text-bushveld-50 text-center py-3 rounded-full mt-2"
            >
              Plan your safari
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=2400&q=85"
          alt="Elephants walking through Kruger National Park at golden hour"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ironwood-900/40 via-ironwood-900/20 to-ironwood-900/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-24 lg:pb-32 pt-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-bushveld-200 mb-6">
            <span className="h-px w-10 bg-bushveld-200/70" />
            Kruger National Park · Mpumalanga
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-bushveld-50 leading-[0.95] text-balance">
            The bushveld,<br />
            <span className="italic font-light text-savanna-200">through Goodman's eyes.</span>
          </h1>
          <p className="mt-6 font-display italic text-2xl md:text-3xl text-savanna-200/95">
            Ku xonga ka ntumbuluko!
          </p>
          <p className="mt-6 text-lg md:text-xl text-bushveld-100/90 max-w-2xl leading-relaxed">
            Private guided safaris in and around Kruger National Park. Trusted
            for over twenty-two years — tracking, reading the bush and quietly
            finding the wild things that matter.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-bushveld-50 text-ironwood-900 rounded-full font-medium hover:bg-white transition-all"
            >
              Plan your safari
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#tours"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-bushveld-100/50 text-bushveld-50 rounded-full font-medium hover:bg-bushveld-50/10 transition-all"
            >
              Browse experiences
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 text-bushveld-100/85 text-sm">
            <div className="flex items-center gap-2">
              <Star size={16} className="text-savanna-300" />
              <span>22+ years in tourism</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-savanna-300" />
              <span>FGASA-qualified guide</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-savanna-300" />
              <span>Small private groups</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-bushveld-100/70 text-xs tracking-[0.3em] uppercase z-10">
        Scroll
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative py-28 lg:py-40 bg-bushveld-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=1200&q=85"
                alt="Goodman, safari guide, scanning the bushveld"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-savanna-200 px-6 py-5 rounded-sm hidden md:block">
              <div className="font-display text-4xl text-ironwood-900">22+</div>
              <div className="text-xs uppercase tracking-widest text-ironwood-700 mt-1">
                Years in tourism
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <SectionLabel>About your guide</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ironwood-900 mt-5 leading-[1.05] text-balance">
            Born of the bush. <span className="italic font-light text-bushveld-700">Trained for it.</span>
          </h2>
          <div className="mt-8 space-y-5 text-ironwood-700 text-lg leading-relaxed max-w-2xl">
            <p>
              Goodman grew up on the edges of the Kruger, where reading the
              bush isn't a profession — it's a first language. He has spent
              more than 22 years guiding visitors from every corner of the
              world, from honeymooners to wildlife photographers.
            </p>
            <p>
              His safaris move slowly. He waits, listens and lets the park
              show itself. The Big Five are the easy part — what guests
              remember is the way Goodman sees the small things: a dung
              beetle's path, a lilac-breasted roller catching the sun,
              the quiet hour before lions hunt.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {[
              { n: "22+", l: "Years in tourism" },
              { n: "Big 5", l: "Tracking expert" },
              { n: "Local", l: "Born of the bush" },
            ].map((s) => (
              <div key={s.l} className="border-t border-bushveld-300 pt-4">
                <div className="font-display text-3xl text-ironwood-900">
                  {s.n}
                </div>
                <div className="text-sm text-ironwood-600 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Tours() {
  return (
    <section id="tours" className="relative py-28 lg:py-40 bg-ironwood-900 text-bushveld-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="max-w-3xl mb-16 lg:mb-24">
          <SectionLabel>
            <span className="text-bushveld-300">Safari experiences</span>
          </SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-5 leading-[1.05] text-balance">
            Four ways into the wild,{" "}
            <span className="italic font-light text-savanna-200">
              each one personal.
            </span>
          </h2>
          <p className="mt-6 text-bushveld-100/80 text-lg leading-relaxed">
            Every safari is private and built around you — the pace, the
            stops, the photos you want to take home. Pick a starting point.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {TOURS.map((t, i) => {
            const Icon = t.icon;
            return (
              <Reveal key={t.name} delay={i * 0.08}>
                <article className="group relative bg-ironwood-800 border border-ironwood-700 rounded-sm overflow-hidden h-full flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-7 lg:p-9 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-bushveld-600/30 border border-bushveld-500/40 flex items-center justify-center">
                          <Icon size={18} className="text-savanna-200" />
                        </div>
                        <h3 className="font-display text-2xl text-bushveld-50">
                          {t.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm text-bushveld-200/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} /> {t.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} /> {t.group}
                      </span>
                    </div>

                    <p className="mt-5 text-bushveld-100/85 leading-relaxed flex-1">
                      {t.blurb}
                    </p>

                    <ul className="mt-6 space-y-2">
                      {t.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-center gap-2 text-sm text-bushveld-200/80"
                        >
                          <Check
                            size={14}
                            className="text-savanna-300 flex-shrink-0"
                          />
                          {inc}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className="mt-7 inline-flex items-center gap-2 text-savanna-200 text-sm font-medium border-t border-ironwood-700 pt-5 group/link"
                    >
                      Enquire about this safari
                      <ArrowRight
                        size={14}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="relative py-28 lg:py-40 bg-bushveld-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="max-w-3xl mb-14">
          <SectionLabel>Our guests</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ironwood-900 mt-5 leading-[1.05] text-balance">
            The faces who came{" "}
            <span className="italic font-light text-bushveld-700">and never forgot.</span>
          </h2>
          <p className="mt-6 text-ironwood-700 text-lg leading-relaxed">
            Real guests, on real safaris with Goodman — from Kruger sunsets to
            the canyon viewpoints and the warmth of a village welcome.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[230px] gap-3 md:gap-5">
          {GALLERY.map((g, i) => (
            <Reveal
              key={i}
              delay={i * 0.05}
              className="overflow-hidden rounded-sm"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <a
            href="https://www.instagram.com/goodmanafricansafari/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-bushveld-700 hover:text-bushveld-900 transition-colors"
          >
            <Camera size={18} />
            See more on @goodmanafricansafari
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section
      id="stories"
      className="relative py-28 lg:py-40 bg-bushveld-100 overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-savanna-200/40 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <Reveal className="max-w-3xl mb-14">
          <SectionLabel>Guest stories</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ironwood-900 mt-5 leading-[1.05] text-balance">
            What guests carry{" "}
            <span className="italic font-light text-bushveld-700">home.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="bg-bushveld-50 p-8 lg:p-10 rounded-sm border border-bushveld-200 h-full flex flex-col">
                <Quote size={28} className="text-savanna-400 mb-5" />
                <blockquote className="font-display text-xl text-ironwood-800 leading-snug flex-1">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-bushveld-200">
                  <div className="font-medium text-ironwood-900">{t.name}</div>
                  <div className="text-sm text-ironwood-600 mt-0.5">
                    {t.origin}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "e3c8638d-04db-4df0-b908-5fdf8fbae5b7");
    data.append("subject", `Safari enquiry from ${data.get("name") || "a visitor"}`);
    data.append("from_name", "Goodman African Safari website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(json.message || "Something went wrong. Please try WhatsApp.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Couldn't reach the server. Please try WhatsApp or email Goodman directly.");
    }
  };

  return (
    <section id="contact" className="relative py-28 lg:py-40 bg-ironwood-900 text-bushveld-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <SectionLabel>
            <span className="text-bushveld-300">Get in touch</span>
          </SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-5 leading-[1.05] text-balance">
            Plan your safari{" "}
            <span className="italic font-light text-savanna-200">with Goodman.</span>
          </h2>
          <p className="mt-6 text-bushveld-100/80 text-lg leading-relaxed">
            Tell us when you're visiting and what you'd like to see. Goodman
            replies personally — usually within a few hours, sometimes from
            inside the park.
          </p>

          <div className="mt-12 space-y-6">
            <a
              href="https://wa.me/27763581921"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-bushveld-700/40 border border-bushveld-500/30 flex items-center justify-center group-hover:bg-bushveld-600/40 transition-colors">
                <Phone size={18} className="text-savanna-200" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-bushveld-300">
                  Call or WhatsApp
                </div>
                <div className="text-bushveld-50 mt-0.5">+27 76 358 1921</div>
              </div>
            </a>
            <a
              href="mailto:goodman.african.safari@gmail.com"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-bushveld-700/40 border border-bushveld-500/30 flex items-center justify-center group-hover:bg-bushveld-600/40 transition-colors">
                <Mail size={18} className="text-savanna-200" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-bushveld-300">
                  Email
                </div>
                <div className="text-bushveld-50 mt-0.5">
                  goodman.african.safari@gmail.com
                </div>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-bushveld-700/40 border border-bushveld-500/30 flex items-center justify-center">
                <MapPin size={18} className="text-savanna-200" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-bushveld-300">
                  Based in
                </div>
                <div className="text-bushveld-50 mt-0.5">
                  Hoedspruit · Mpumalanga · South Africa
                </div>
              </div>
            </div>
            <a
              href="https://www.instagram.com/goodmanafricansafari/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-full bg-bushveld-700/40 border border-bushveld-500/30 flex items-center justify-center group-hover:bg-bushveld-600/40 transition-colors">
                <Camera size={18} className="text-savanna-200" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-bushveld-300">
                  Instagram
                </div>
                <div className="text-bushveld-50 mt-0.5">
                  @goodmanafricansafari
                </div>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          {status === "success" ? (
            <div className="bg-ironwood-800 border border-savanna-300/40 p-8 lg:p-12 rounded-sm">
              <div className="w-14 h-14 rounded-full bg-savanna-300/20 border border-savanna-300/40 flex items-center justify-center mb-6">
                <Check size={26} className="text-savanna-200" />
              </div>
              <h3 className="font-display text-3xl text-bushveld-50">
                Your enquiry is on its way.
              </h3>
              <p className="mt-4 text-bushveld-100/85 leading-relaxed">
                Goodman will read it himself and reply personally — usually
                within a few hours, sometimes from inside the park. Asante.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-8 inline-flex items-center gap-2 text-savanna-200 text-sm font-medium border-t border-ironwood-700 pt-5"
              >
                Send another enquiry
                <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-ironwood-800 border border-ironwood-700 p-8 lg:p-12 rounded-sm space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <Field label="Your name" name="name" placeholder="Jane Doe" required />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <Field
                  label="Travel dates"
                  name="dates"
                  placeholder="e.g. 12–18 October"
                />
                <Field
                  label="Group size"
                  name="group"
                  placeholder="2 adults, 1 child"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-bushveld-300 mb-2">
                  What kind of safari are you imagining?
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="A full day in Kruger, Big Five, photography focus…"
                  className="w-full bg-ironwood-900 border border-ironwood-700 focus:border-savanna-300 outline-none px-4 py-3 text-bushveld-50 placeholder:text-ironwood-400 rounded-sm transition-colors"
                />
              </div>

              <input
                type="checkbox"
                name="botcheck"
                tabIndex="-1"
                autoComplete="off"
                className="hidden"
              />

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-savanna-300 text-ironwood-900 rounded-full font-medium hover:bg-savanna-200 transition-colors group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "Sending…" : "Send enquiry"}
                {status !== "submitting" && (
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                )}
              </button>

              {status === "error" && (
                <p className="text-sm text-red-300">{errorMsg}</p>
              )}

              <p className="text-xs text-bushveld-300/70">
                Goodman reads every message himself.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, required = false }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-widest text-bushveld-300 mb-2">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full bg-ironwood-900 border border-ironwood-700 focus:border-savanna-300 outline-none px-4 py-3 text-bushveld-50 placeholder:text-ironwood-400 rounded-sm transition-colors"
      />
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-ironwood-900 border-t border-ironwood-700/60 text-bushveld-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logoUrl}
              alt="Goodman African Safari logo"
              className="h-14 w-14 rounded-full object-cover ring-1 ring-bushveld-700"
            />
            <div className="font-display text-xl text-bushveld-50 leading-tight">
              Goodman <br />
              <span className="italic font-light">African Safari</span>
            </div>
          </div>
          <p className="mt-5 text-sm italic font-display text-savanna-200">
            Ku xonga ka ntumbuluko!
          </p>
          <p className="mt-3 text-sm leading-relaxed text-bushveld-300 max-w-xs">
            Private guided safaris in Kruger National Park and the surrounding
            Mpumalanga lowveld.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-bushveld-400 mb-4">
            Explore
          </div>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-bushveld-50 transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-bushveld-400 mb-4">
            Contact
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://wa.me/27763581921"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bushveld-50 transition-colors"
              >
                +27 76 358 1921
              </a>
            </li>
            <li>
              <a
                href="mailto:goodman.african.safari@gmail.com"
                className="hover:text-bushveld-50 transition-colors break-all"
              >
                goodman.african.safari@gmail.com
              </a>
            </li>
            <li>Hoedspruit, Mpumalanga</li>
            <li>
              <a
                href="https://www.instagram.com/goodmanafricansafari/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-bushveld-50 transition-colors"
              >
                <Camera size={14} />
                @goodmanafricansafari
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ironwood-700/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-bushveld-400">
          <div>
            © {new Date().getFullYear()} Goodman African Safari. All rights reserved.
          </div>
          <div>Crafted by KaizenMedia.</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- WhatsApp floating button ---------- */

function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi Goodman, I'd like to enquire about a safari."
  );
  return (
    <a
      href={`https://wa.me/27763581921?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Goodman on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group inline-flex items-center gap-3 pl-4 pr-5 py-3 bg-[#25D366] hover:bg-[#1ebe5b] text-white rounded-full shadow-xl shadow-ironwood-900/30 hover:shadow-2xl hover:shadow-ironwood-900/40 transition-all duration-300 hover:-translate-y-0.5"
    >
      <svg
        viewBox="0 0 32 32"
        width="26"
        height="26"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.001 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.252.59 4.45 1.71 6.39L3.2 28.8l6.564-1.71a12.74 12.74 0 0 0 6.237 1.61h.005c7.07 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.704 12.704 0 0 0 16.001 3.2zm0 23.355h-.004a10.6 10.6 0 0 1-5.402-1.48l-.388-.23-4.026 1.05 1.072-3.92-.252-.402a10.59 10.59 0 0 1-1.623-5.673c0-5.852 4.77-10.621 10.624-10.621 2.836 0 5.502 1.105 7.507 3.112a10.55 10.55 0 0 1 3.107 7.514c0 5.852-4.77 10.65-10.615 10.65zm5.825-7.97c-.32-.16-1.89-.93-2.183-1.036-.293-.107-.506-.16-.72.16-.213.32-.826 1.036-1.012 1.25-.187.213-.373.24-.693.08-.32-.16-1.347-.497-2.566-1.583-.948-.846-1.589-1.89-1.775-2.21-.187-.32-.02-.493.14-.652.143-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.524-.54-.72-.55-.187-.01-.4-.012-.613-.012a1.176 1.176 0 0 0-.853.4c-.293.32-1.12 1.094-1.12 2.667 0 1.573 1.146 3.094 1.306 3.307.16.213 2.253 3.44 5.46 4.823.763.33 1.358.527 1.822.674.766.243 1.463.21 2.014.127.614-.092 1.89-.773 2.157-1.52.266-.747.266-1.387.187-1.52-.08-.133-.293-.213-.613-.373z" />
      </svg>
      <span className="text-sm font-medium tracking-wide hidden sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}

/* ---------- Page ---------- */

export default function App() {
  return (
    <div className="bg-bushveld-50 text-ironwood-900">
      <Nav />
      <Hero />
      <About />
      <Tours />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
