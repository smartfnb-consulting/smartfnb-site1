import { useState } from "react";
import {
  Award,
  Briefcase,
  ChevronRight,
  Compass,
  Download,
  FileText,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Quote,
  Send,
  Star,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

/**
 * SMART F&B Hospitality Consulting Group
 * Brand Identity:
 * - Mark: Minimal peacock feather, charcoal #2C2C2C, gold eye accent #B8960C
 * - Typography: Serif (Cormorant Garamond) for primary, sans-serif light for secondary
 * - Palette: Deep charcoal, rich gold, white/transparent backgrounds
 * - Feeling: Senior professional. Quiet confidence. No noise.
 */
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "india" | "international">("all");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const personalInfo = {
    name: "Ramkumar",
    title: "F&B Operations Leader & Hospitality Consultant",
    company: "SMART F&B Hospitality Consulting Group",
    tagline: "Building Standards. Delivering Results.",
    location: "Thiruvananthapuram, Kerala, India",
    phone: "+91 9778572399",
    email: "smartfnbconsulting@outlook.com",
    about:
      "I help F&B operators — new openings and struggling restaurants — build the systems, standards, and financial controls that turn a concept into a business. 20 years. Multiple markets. One standard.",
    philosophy:
      "I am not running a restaurant. I am running a standard. I am not building a career. I am building something that lasts.",
    languages: ["English", "Tamil", "Hindi", "Malayalam", "Arabic", "Sinhala"],
    certifications: [
      { name: "WSET Level 2 in Wines", issuer: "Wine & Spirit Education Trust" },
      { name: "Diploma in Hotel Management", issuer: "State Board of Technical Education" },
    ],
    stats: [
      { value: "20+", label: "Years in F&B" },
      { value: "10+", label: "Years Senior Management" },
      { value: "5+", label: "Pre-opening Projects" },
      { value: "6", label: "Countries & Markets" },
    ],
  };

  const experience = [
    {
      role: "Food & Beverage Manager (Pre-opening)",
      company: "HANAMI Pan Asian & Oishi — UDS Group of Hotels",
      location: "Thiruvananthapuram, Kerala, India",
      period: "July 2025 – Present",
      type: "india",
      highlights: [
        "Sole pre-opening hire. Built all operational structures, SOPs, and service standards from zero.",
        "Designed and launched the full beverage program — cocktail menu, mocktail list, wine selection, and bar standards.",
        "Established vendor networks, negotiated supply contracts, and managed pre-opening budgets end to end.",
        "Recruited, onboarded, and trained the entire front-of-house team to five-star service standards.",
        "Oversaw parallel operations for sister outlet Oishi from launch through stabilization.",
        "Runs SMART F&B Hospitality Consulting Group in parallel — providing advisory, audit, and bar program services to independent operators across India.",
      ],
    },

    {
      role: "Senior F&B Management",
      company: "Luxury Hotels & Premium Venues",
      location: "Kuwait, KSA, Singapore, Sri Lanka",
      period: "Pre-2020",
      type: "international",
      highlights: [
        "Directed multicultural service teams across six international markets.",
        "Owned P&L accountability, budgeting, and cost control systems across multiple outlets.",
        "Engineered menus using live sales data — identifying and promoting high-margin, fast-moving items.",
        "Designed and executed exclusive VIP events, wine tastings, and personalised guest relations programs.",
        "Developed pool bar concepts, outdoor dining activations, and signature beverage trolley experiences.",
      ],
    },
  ];

  const services = [
    {
      num: "01",
      title: "F&B Operations Consulting",
      desc: "End-to-end assessment and restructuring of F&B operations. Covers daily operational flow, service standards, guest experience, inter-department coordination, and reporting structure. Ideal for properties experiencing inconsistency, declining covers, or post-management transitions.",
      delivers: "Operations audit  |  SOPs  |  Weekly review framework",
    },
    {
      num: "02",
      title: "Pre-opening Setup",
      desc: "Full pre-opening support from concept stage to first service. Layout review, equipment planning, staff recruitment, menu development, vendor identification, training, and soft opening management. Built for owners who want it done right the first time.",
      delivers: "Pre-opening checklist  |  SOPs  |  Training plan  |  Opening support",
    },
    {
      num: "03",
      title: "Menu Engineering",
      desc: "Scientific and commercial review of your existing menu. Classifies every item as Star, Plowhorse, Puzzle, or Dog using real sales data. Identifies high-margin, fast-moving items and recommends restructuring for profitability and guest experience.",
      delivers: "Engineering matrix  |  Pricing recommendations  |  Redesign brief",
    },
    {
      num: "04",
      title: "Bar Program Development",
      desc: "Design and launch of a complete beverage program — back bar curation to cocktail menu architecture. Covers spirit selection, recipe development, beverage cost control, glassware strategy, and bar SOP documentation. Premium-market craft bar standard.",
      delivers: "Cocktail & mocktail menu  |  Bar SOP  |  Cost targets  |  Indent list",
    },
    {
      num: "05",
      title: "Team Training & SOP Development",
      desc: "Structured training programs for F&B teams at all levels — from service associates to outlet managers. Covers service standards, product knowledge, guest handling, upselling, and operational accountability. SOPs written for actual use, not filing.",
      delivers: "Training calendar  |  SOP documents  |  Assessment framework",
    },
    {
      num: "06",
      title: "Hygiene, FSSAI & FoSTaC Implementation",
      desc: "Comprehensive setup of food safety, hygiene protocols, and FSSAI regulatory compliance. Kitchen hygiene checklists, FoSTaC training standards, and food handling SOPs that ensure your operation is fully compliant and audit-ready.",
      delivers: "Food safety checklists  |  FSSAI compliance guide  |  FoSTaC module",
    },
  ];

  const filteredExperience =
    activeTab === "all" ? experience : experience.filter((e) => e.type === activeTab);

  const handleInquirySubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("https://formspree.io/f/mdajbqpb", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        toast.success("Inquiry sent. I will respond within 24 hours.");
        setName(""); setEmail(""); setMessage("");
      } else {
        toast.error("Could not send. Try WhatsApp or email directly.");
      }
    } catch {
      toast.error("Network error. Try WhatsApp or email directly.");
    } finally {
      setSending(false);
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      "Hello Ramkumar, I visited your portfolio and would like to enquire about your SMART F&B consulting services."
    );
    window.open(`https://wa.me/919778572399?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white text-[#2C2C2C] selection:bg-[#B8960C]/20">

      {/* ─── HEADER ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#2C2C2C]/10 shadow-sm">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663301976432/4WTLXe9JWCdcm69maUFgx3/smartfb_feather_bold-AofsZ6nuVYymEEfpL6LXmL.webp"
                alt="SMART F&B Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-serif text-base tracking-widest font-bold text-[#2C2C2C] block leading-none">
                SMART F&B
              </span>
              <span className="text-[9px] uppercase tracking-widest text-[#2C2C2C]/70 font-light block mt-0.5">
                Hospitality Consulting Group
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wider font-medium text-[#2C2C2C]/70">
            <a href="#about" className="hover:text-[#B8960C] transition-colors">About</a>
            <a href="#services" className="hover:text-[#B8960C] transition-colors">Services</a>
            <a href="#experience" className="hover:text-[#B8960C] transition-colors">Experience</a>
            <a href="#credentials" className="hover:text-[#B8960C] transition-colors">Credentials</a>
            <a href="#contact" className="hover:text-[#B8960C] transition-colors">Contact</a>
          </nav>

          <div className="hidden md:block ml-4">
            <Button
              variant="outline"
              className="border-[#2C2C2C] text-[#2C2C2C] hover:bg-[#2C2C2C] hover:text-white uppercase tracking-wider text-xs font-bold"
              asChild
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <button
            className="md:hidden text-[#2C2C2C]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 pt-24 px-6 md:hidden">
          <nav className="flex flex-col space-y-6 text-lg uppercase tracking-wider font-medium text-[#2C2C2C]/70">
            {["about", "services", "experience", "credentials", "contact"].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#B8960C] capitalize"
              >
                {sec === "credentials" ? "Credentials" : sec.charAt(0).toUpperCase() + sec.slice(1)}
              </a>
            ))}
            <Button
              variant="outline"
              className="w-full uppercase tracking-wider text-xs font-bold border-[#2C2C2C] text-[#2C2C2C]"
              asChild
            >
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Get In Touch</a>
            </Button>
          </nav>
        </div>
      )}

      {/* ─── HERO ────────────────────────────────────────────────────────────── */}
      <section id="about" className="relative pt-16 pb-24 md:py-40 overflow-hidden border-b border-[#2C2C2C]/10">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-widest text-[#B8960C] font-bold">
                  {personalInfo.company}
                </p>
                <h1
                  className="text-6xl md:text-7xl font-serif font-bold tracking-tight leading-none"
                  style={{ color: "#2C2C2C" }}
                >
                  {personalInfo.name}
                </h1>
                <p className="text-xl md:text-2xl font-serif text-[#2C2C2C]/80 italic">
                  {personalInfo.title}
                </p>
                <div
                  className="border border-[#B8960C]/30 text-sm px-5 py-4 rounded-sm bg-[#B8960C]/3 max-w-2xl leading-relaxed italic font-serif"
                  style={{ color: "#2C2C2C" }}
                >
                  "To deliver expert-led F&B consulting that builds profitable, guest-focused operations
                  from concept to execution — ensuring measurable outcomes for every client we serve."
                </div>
              </div>

              <p className="text-base md:text-lg text-[#2C2C2C]/75 leading-relaxed max-w-2xl font-light">
                {personalInfo.about}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#2C2C2C]/10">
                {personalInfo.stats.map((stat, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="text-4xl md:text-5xl font-serif font-bold text-[#B8960C]">
                      {stat.value}
                    </span>
                    <p className="text-xs uppercase tracking-wider text-[#2C2C2C]/60 font-semibold">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  className="bg-[#2C2C2C] hover:bg-[#1a1a1a] text-white uppercase tracking-wider text-xs px-6 py-5 font-bold"
                  asChild
                >
                  <a href="#services">Consulting Services</a>
                </Button>
                <Button
                  variant="outline"
                  className="border-[#2C2C2C]/30 hover:border-[#2C2C2C] text-[#2C2C2C] uppercase tracking-wider text-xs px-6 py-5"
                  asChild
                >
                  <a href="#experience">View Track Record</a>
                </Button>
              </div>
            </div>

            {/* Photo */}
            <div className="lg:col-span-5 flex flex-col items-center gap-6">
              <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden rounded-sm border border-[#2C2C2C]/20 shadow-lg group">
                <img
                  src="/manus-storage/WhatsAppImage2026-05-29at16.22.50_c0f27ccb.jpeg"
                  alt="Ramkumar — F&B Operations Leader"
                  className="w-full h-full object-cover grayscale contrast-115 transition-all duration-500 group-hover:grayscale-0"
                />
              </div>
              <div className="text-center space-y-1">
                <p className="font-serif font-bold text-[#2C2C2C]">Ramkumar</p>
                <p className="text-xs uppercase tracking-widest text-[#2C2C2C]/60 font-bold">
                  F&B OPERATIONS LEADER
                </p>
                <p className="text-xs text-[#2C2C2C]/50">
                  Thiruvananthapuram, Kerala, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-32 border-b border-[#2C2C2C]/10 bg-[#F9F7F4]">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663301976432/4WTLXe9JWCdcm69maUFgx3/smartfb_feather_bold-AofsZ6nuVYymEEfpL6LXmL.webp"
              alt="Feather"
              className="w-12 h-12 opacity-80"
            />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#2C2C2C]">
              Delivering Excellence in Hospitality
            </h2>
            <p className="text-lg md:text-xl text-[#2C2C2C]/70 font-serif italic">
              {personalInfo.tagline}
            </p>
            <p className="text-base md:text-lg text-[#2C2C2C]/75 leading-relaxed font-light max-w-2xl mx-auto">
              At <strong>SMART F&B Hospitality Consulting Group</strong>, the standard is non-negotiable: every property we touch must be measurably, visibly, operationally better than when we arrived.
            </p>
            <p className="text-base text-[#2C2C2C]/70 leading-relaxed font-light italic">
              We do not build reports that sit in folders. We build systems that run without us and teams that know exactly what good looks like. Every engagement is personal. Every standard holds.
            </p>
          </div>
        </div>
      </section>

      {/* ─── METHODOLOGY ────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-32 border-b border-[#2C2C2C]/10">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C2C2C] mb-16 text-center">
              How We Work
            </h2>
            <p className="text-center text-[#2C2C2C]/70 mb-12 font-light">
              A strict, results-driven four-phase process. No ambiguity at handover.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  num: "01",
                  title: "Assess",
                  desc: "Enter the operation with fresh eyes. No assumptions. Observe, ask the right questions, and map the actual gap between where you are and where you need to be."
                },
                {
                  num: "02",
                  title: "Design",
                  desc: "Build a plan that fits your property, your team size, your market, your budget. Not a generic framework pulled from a textbook."
                },
                {
                  num: "03",
                  title: "Execute",
                  desc: "Work inside the operation, side by side with your team. Train in person, fix in real time, and hold the standard ourselves first."
                },
                {
                  num: "04",
                  title: "Hand Over",
                  desc: "Document everything: SOPs, checklists, training materials. The goal is to make ourselves unnecessary. Your team should not need us forever."
                }
              ].map((step, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl font-serif font-bold text-[#B8960C] flex-shrink-0">
                      {step.num}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-lg font-serif font-bold text-[#2C2C2C]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#2C2C2C]/70 leading-relaxed font-light">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ───────────────────────────────────────────────────────── */}
      <section id="services" className="py-20 md:py-32 border-b border-[#2C2C2C]/10 bg-[#F9F7F4]">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C2C2C] mb-4 text-center">
              What I Deliver
            </h2>
            <p className="text-center text-[#2C2C2C]/70 mb-16 font-light">
              Consulting & Operations Setup
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, idx) => (
                <Card key={idx} className="border-[#2C2C2C]/10 bg-white hover:shadow-md transition-shadow">
                  <CardContent className="pt-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl font-serif font-bold text-[#B8960C] flex-shrink-0">
                        {service.num}
                      </span>
                      <h3 className="text-lg font-serif font-bold text-[#2C2C2C]">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#2C2C2C]/70 leading-relaxed font-light">
                      {service.desc}
                    </p>
                    <p className="text-xs uppercase tracking-widest text-[#B8960C] font-bold pt-2">
                      {service.delivers}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Button
                variant="outline"
                className="border-[#2C2C2C] text-[#2C2C2C] hover:bg-[#2C2C2C] hover:text-white uppercase tracking-wider text-xs font-bold px-6 py-5"
                asChild
              >
                <a href="/manus-storage/SMART_FB_Consulting_Brochure_162af44b.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download Full PDF Brochure
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ─────────────────────────────────────────────────────── */}
      <section id="experience" className="py-20 md:py-32 border-b border-[#2C2C2C]/10">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C2C2C] mb-4 text-center">
            Professional Experience
          </h2>
          <p className="text-center text-[#2C2C2C]/70 mb-12 font-light">
            Two decades of premium F&B management across India, Gulf, and Southeast Asia.
          </p>

          <div className="flex justify-center gap-3 mb-12">
            {["all", "india", "international"].map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "default" : "outline"}
                className={`uppercase tracking-wider text-xs font-bold ${
                  activeTab === tab
                    ? "bg-[#2C2C2C] text-white hover:bg-[#1a1a1a]"
                    : "border-[#2C2C2C]/30 text-[#2C2C2C]"
                }`}
                onClick={() => setActiveTab(tab as "all" | "india" | "international")}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {filteredExperience.map((exp, idx) => (
              <Card key={idx} className="border-[#2C2C2C]/10 bg-white">
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-[#2C2C2C]">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-[#B8960C] font-bold uppercase tracking-wider">
                      {exp.company}
                    </p>
                    <p className="text-xs text-[#2C2C2C]/60">
                      {exp.location} • {exp.period}
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, hidx) => (
                      <li key={hidx} className="flex gap-3 text-sm text-[#2C2C2C]/75 font-light">
                        <span className="text-[#B8960C] flex-shrink-0 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CREDENTIALS ────────────────────────────────────────────────────── */}
      <section id="credentials" className="py-20 md:py-32 border-b border-[#2C2C2C]/10 bg-[#F9F7F4]">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C2C2C] mb-12 text-center">
            Certifications & Languages
          </h2>
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-bold text-[#2C2C2C]">Professional Certifications</h3>
              <div className="space-y-3">
                {personalInfo.certifications.map((cert, idx) => (
                  <Card key={idx} className="border-[#B8960C]/30 bg-white">
                    <CardContent className="pt-4 space-y-1">
                      <p className="font-serif font-bold text-[#2C2C2C]">{cert.name}</p>
                      <p className="text-sm text-[#2C2C2C]/60 font-light">{cert.issuer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-serif font-bold text-[#2C2C2C]">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {personalInfo.languages.map((lang, idx) => (
                  <Badge
                    key={idx}
                    className="bg-[#B8960C]/10 text-[#2C2C2C] border border-[#B8960C]/30 font-light"
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 md:py-32">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C2C2C] mb-12 text-center">
            Get In Touch
          </h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-3">
                <h3 className="text-lg font-serif font-bold text-[#2C2C2C]">Direct Contact</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Mail className="w-5 h-5 text-[#B8960C] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#2C2C2C]/60 font-light">Email</p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="font-serif font-bold text-[#2C2C2C] hover:text-[#B8960C] transition-colors"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Phone className="w-5 h-5 text-[#B8960C] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#2C2C2C]/60 font-light">Phone</p>
                      <a
                        href={`tel:${personalInfo.phone}`}
                        className="font-serif font-bold text-[#2C2C2C] hover:text-[#B8960C] transition-colors"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-[#B8960C] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#2C2C2C]/60 font-light">Location</p>
                      <p className="font-serif font-bold text-[#2C2C2C]">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                className="w-full bg-[#2C2C2C] hover:bg-[#1a1a1a] text-white uppercase tracking-wider text-xs font-bold py-5"
                onClick={openWhatsApp}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Connect on WhatsApp
              </Button>
            </div>

            {/* Inquiry Form */}
            <div>
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="e.g. John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border-[#2C2C2C]/20 bg-white text-[#2C2C2C] placeholder:text-[#2C2C2C]/40"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="e.g. john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-[#2C2C2C]/20 bg-white text-[#2C2C2C] placeholder:text-[#2C2C2C]/40"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Describe your outlet format, pre-opening timeline, or specific operational challenges..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="border-[#2C2C2C]/20 bg-white text-[#2C2C2C] placeholder:text-[#2C2C2C]/40 min-h-32"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-[#B8960C] hover:bg-[#9a6f14] text-white uppercase tracking-wider text-xs font-bold py-5"
                >
                  {sending ? (
                    <>
                      <span className="animate-spin mr-2">⟳</span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Inquiry
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-[#2C2C2C]/10 bg-[#F9F7F4] py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#2C2C2C]/60 font-light">
          <div className="flex items-center gap-2">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663301976432/4WTLXe9JWCdcm69maUFgx3/smartfb_feather_bold-AofsZ6nuVYymEEfpL6LXmL.webp"
              alt="SMART F&B"
              className="w-6 h-6"
            />
            <span>SMART F&B Hospitality Consulting Group</span>
          </div>
          <p>Made with Manus</p>
        </div>
      </footer>
    </div>
  );
}
