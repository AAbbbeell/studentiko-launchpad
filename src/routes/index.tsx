import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";
import {
  GraduationCap, Users, Briefcase, Award, Calendar, Globe,
  Code2, Palette, Cloud, Shield, Brain, BarChart3, Megaphone, Target,
  Map, FileText, MessageSquare, BadgeCheck, Network, Handshake, Bell, Trophy, LineChart,
  ArrowRight, Sparkles, Star, Menu, X, Clock, Check,
  Shirt, ShoppingBag, Footprints, Backpack, Watch, FlaskConical,
  Truck, Droplets,
  Camera, Video, Smartphone, Scissors, Sun, Zap, ChefHat, Cake, PenTool,
} from "lucide-react";
import { Twitter, Linkedin, Instagram, Facebook, Github, Discord, Telegram, WhatsApp } from "@/lib/social-icons";

import heroLearning from "@/assets/hero-learning.jpg";
import heroCoding from "@/assets/hero-coding.jpg";
import heroScholarship from "@/assets/hero-scholarship.jpg";
import heroInternship from "@/assets/hero-internship.jpg";
import heroConference from "@/assets/hero-conference.jpg";
import oppInternship from "@/assets/opp-internship.jpg";
import oppScholarship from "@/assets/opp-scholarship.jpg";
import oppCompetition from "@/assets/opp-competition.jpg";
import oppHackathon from "@/assets/opp-hackathon.jpg";
import oppVolunteer from "@/assets/opp-volunteer.jpg";
import oppExchange from "@/assets/opp-exchange.jpg";
import productClothes from "@/assets/product-clothes.jpg";
import productAccessories from "@/assets/product-accessories.jpg";
import productLabcoat from "@/assets/product-labcoat.jpg";
import productFootwear from "@/assets/product-footwear.jpg";
import productBags from "@/assets/product-bags.jpg";
import oppStartup from "@/assets/opp-startup.jpg";
import oppEntrepreneurship from "@/assets/opp-entrepreneurship.jpg";
import skillGraphicDesign from "@/assets/skill-graphic-design.jpg";
import skillBaking from "@/assets/skill-baking.jpg";
import skillPhotography from "@/assets/skill-photography.jpg";
import skillCatering from "@/assets/skill-catering.jpg";
import skillVideography from "@/assets/skill-videography.jpg";
import skillSoftware from "@/assets/skill-software.jpg";
import skillHairdressing from "@/assets/skill-hairdressing.jpg";
import skillBarbing from "@/assets/skill-barbing.jpg";
import skillCrochet from "@/assets/skill-crochet.jpg";
import skillSolar from "@/assets/skill-solar.jpg";
import serviceLaundry from "@/assets/service-laundry.jpg";
import serviceCourier from "@/assets/service-courier.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Studentico — Empower Your Future" },
      { name: "description", content: "All-in-one student platform for career training, mentorship, internships, scholarships and real-world opportunities." },
      { property: "og:title", content: "Studentico — Empower Your Future" },
      { property: "og:description", content: "Career training, mentorship, internships and scholarships — everything students need to build their future." },
    ],
  }),
});

const slides = [
  { img: heroLearning, tag: "Career Training", value: "500+ students enrolled", tone: "from-indigo-600/70 to-fuchsia-600/40" },
  { img: heroCoding, tag: "Coding Bootcamp", value: "12-week intensive", tone: "from-cyan-500/70 to-indigo-700/40" },
  { img: heroScholarship, tag: "Scholarship Alert", value: "Applications Open", tone: "from-fuchsia-600/70 to-indigo-700/40" },
  { img: heroInternship, tag: "Internship", value: "Google Summer Program", tone: "from-indigo-700/70 to-cyan-500/40" },
  { img: heroConference, tag: "Tech Conference", value: "Global Summit 2026", tone: "from-violet-700/70 to-cyan-500/40" },
];

const stats = [
  { v: "10,000+", l: "Students" },
  { v: "500+", l: "Trainings" },
  { v: "100+", l: "Mentors" },
  { v: "50+", l: "Career Partners" },
];



const features = [
  { icon: GraduationCap, title: "Career Training", desc: "Professional courses taught by industry experts.", color: "indigo" },
  { icon: Users, title: "Mentorship", desc: "One-on-one guidance from working professionals.", color: "violet" },
  { icon: Briefcase, title: "Internships", desc: "Discover internship opportunities that matter.", color: "cyan" },
  { icon: Award, title: "Scholarships", desc: "Find scholarships from around the world.", color: "fuchsia" },
  { icon: Calendar, title: "Events", desc: "Hackathons, bootcamps and live workshops.", color: "amber" },
  { icon: Globe, title: "Community", desc: "Connect with like-minded ambitious students.", color: "emerald" },
];

const featureColorStyles: Record<string, { bg: string; cardBg: string; text: string; shadow: string; border: string }> = {
  indigo: { bg: "bg-indigo-100", cardBg: "bg-indigo-50/90", text: "text-indigo-600", shadow: "shadow-indigo-500/20", border: "border-indigo-100" },
  violet: { bg: "bg-violet-100", cardBg: "bg-violet-50/90", text: "text-violet-600", shadow: "shadow-violet-500/20", border: "border-violet-100" },
  cyan: { bg: "bg-cyan-100", cardBg: "bg-cyan-50/90", text: "text-cyan-600", shadow: "shadow-cyan-500/20", border: "border-cyan-100" },
  fuchsia: { bg: "bg-fuchsia-100", cardBg: "bg-fuchsia-50/90", text: "text-fuchsia-600", shadow: "shadow-fuchsia-500/20", border: "border-fuchsia-100" },
  amber: { bg: "bg-amber-100", cardBg: "bg-amber-50/90", text: "text-amber-600", shadow: "shadow-amber-500/20", border: "border-amber-100" },
  emerald: { bg: "bg-emerald-100", cardBg: "bg-emerald-50/90", text: "text-emerald-600", shadow: "shadow-emerald-500/20", border: "border-emerald-100" },
};


const benefits = [
  { icon: Map, title: "Career Roadmap", d: "A personalized path from where you are to where you want to be." },
  { icon: FileText, title: "Resume Review", d: "Line-by-line feedback from recruiters at top companies." },
  { icon: MessageSquare, title: "Interview Prep", d: "Mock interviews and behavioral coaching that actually works." },
  { icon: BadgeCheck, title: "Certifications", d: "Industry-recognized credentials employers trust." },
  { icon: Network, title: "Networking", d: "A global community of peers, mentors and hiring partners." },
  { icon: Handshake, title: "Internship Matching", d: "Get matched to internships based on your goals and skills." },
  { icon: Bell, title: "Job Alerts", d: "Curated openings delivered before they hit public boards." },
  { icon: Trophy, title: "Skill Assessments", d: "Benchmark yourself and track measurable growth." },
  { icon: LineChart, title: "Progress Tracking", d: "See exactly how far you've come — every week." },
];

const opportunities = [
  { cat: "Internship", title: "Google STEP Program", deadline: "Mar 15", image: oppInternship },
  { cat: "Scholarship", title: "Global Excellence Award", deadline: "Apr 02", image: oppScholarship },
  { cat: "Competition", title: "Design Challenge 2026", deadline: "Feb 28", image: oppCompetition },
  { cat: "Hackathon", title: "AI for Good Hackathon", deadline: "Mar 22", image: oppHackathon },
  { cat: "Volunteer", title: "Teach the Future", deadline: "Rolling", image: oppVolunteer },
  { cat: "Exchange", title: "Erasmus+ 2026", deadline: "May 10", image: oppExchange },
  { cat: "Startup", title: "Student Startup Packages", deadline: "Rolling", image: oppStartup },
  { cat: "Entrepreneurship", title: "Entrepreneurship Tools Empowerment", deadline: "Rolling", image: oppEntrepreneurship },
];

const products = [
  { image: productClothes, title: "Clothes", tag: "Apparel" },
  { image: productAccessories, title: "Accessories", tag: "Style" },
  { image: productLabcoat, title: "Lab Coats", tag: "Essential" },
  { image: productFootwear, title: "Footwear", tag: "Comfort" },
  { image: productBags, title: "Bags", tag: "Campus" },
];

const services = [
  { icon: Droplets, title: "Laundry", desc: "Fast, affordable wash-and-fold with pickup at your hostel door.", image: serviceLaundry },
  { icon: Truck, title: "Courier", desc: "Reliable same-day pickup and delivery across campus and beyond.", image: serviceCourier },
];

const skills = [
  { icon: PenTool, title: "Graphic Design", level: "Beginner to Pro", image: skillGraphicDesign },
  { icon: ChefHat, title: "Baking", level: "Beginner to Pro", image: skillBaking },
  { icon: Camera, title: "Photography", level: "Beginner to Pro", image: skillPhotography },
  { icon: Cake, title: "Catering", level: "Beginner to Pro", image: skillCatering },
  { icon: Video, title: "Mobile Videography", level: "Beginner to Pro", image: skillVideography },
  { icon: Code2, title: "Software Development", level: "Beginner to Pro", image: skillSoftware },
  { icon: Scissors, title: "Hairdressing", level: "Beginner to Pro", image: skillHairdressing },
  { icon: Scissors, title: "Barbing", level: "Beginner to Pro", image: skillBarbing },
  { icon: Palette, title: "Crocheting", level: "Beginner to Pro", image: skillCrochet },
  { icon: Sun, title: "Solar Installation", level: "Beginner to Pro", image: skillSolar },
];

const testimonials = [
  { name: "Amina K.", uni: "University of Nairobi", quote: "Studentico connected me to a mentor who helped me land my first internship at a global firm.", initials: "AK" },
  { name: "Rahul S.", uni: "IIT Delhi", quote: "The career roadmap gave me clarity. I went from unsure to shipping real projects in three months.", initials: "RS" },
  { name: "Lina M.", uni: "Sorbonne Université", quote: "I found a scholarship I never knew existed. Studentico literally changed my trajectory.", initials: "LM" },
  { name: "Kwame O.", uni: "University of Ghana", quote: "The community here feels like a co-op of ambitious friends all pushing each other forward.", initials: "KO" },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      <Nav />
      <Hero />
      <Products />
      <Services />
      <Features />
      <Skills />
      <Benefits />
      <Opportunities />
      <Testimonials />
      <Community />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 20));

  const links = ["Home", "Products", "Services", "Skills", "Opportunities", "Community", "About"];

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-[0_8px_30px_-12px_rgba(79,70,229,0.15)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img src="/LOGO-COMBO-BLACK.png" alt="Studentico" className="h-11 w-auto object-contain" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="relative hover:text-foreground transition-colors">
              {l}
            </a>
          ))}
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass border-t border-white/40"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2 text-sm font-medium">
                  {l}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function HeroBackdrop() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -left-32 h-[500px] w-[500px] rounded-full bg-indigo-400/40 blur-3xl animate-blob" />
      <div className="absolute top-40 -right-40 h-[560px] w-[560px] rounded-full bg-fuchsia-400/40 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-cyan-300/40 blur-3xl animate-blob" style={{ animationDelay: "6s" }} />
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white/60 shadow-[0_0_20px_rgba(124,58,237,0.35)] animate-float-slow"
          style={{
            top: `${(i * 53) % 100}%`,
            left: `${(i * 37) % 100}%`,
            width: 6 + (i % 4) * 3,
            height: 6 + (i % 4) * 3,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}
    </div>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pt-32"
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMouse({ x: (e.clientX - r.left - r.width / 2) / r.width, y: (e.clientY - r.top - r.height / 2) / r.height });
      }}
    >
      <HeroBackdrop />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" /> The all-in-one platform for students
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-display font-black tracking-tight text-5xl md:text-6xl lg:text-7xl leading-[1.05]"
          >
            Empower Your <span className="text-gradient">Future</span> with Studentico
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
          >
            Unlock career opportunities through practical training, mentorship, internships,
            certifications, scholarships, networking and real-world experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <button className="group inline-flex items-center justify-center gap-2 rounded-full gradient-brand text-white font-semibold px-7 py-3.5 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition">
              Start Learning <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-border bg-white/70 backdrop-blur font-semibold px-7 py-3.5 hover:border-primary hover:text-primary transition">
              Explore Opportunities
            </button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {stats.map((s) => (
              <motion.div
                key={s.l}
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              >
                <div className="font-display text-2xl md:text-3xl font-extrabold text-gradient">
                  <CountUp value={s.v} />
                </div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
          style={{ transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 12}px, 0)` }}
        >
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-2xl shadow-indigo-500/30 ring-1 ring-white/40">
            <AnimatePresence mode="wait">
              <motion.img
                key={i}
                src={slides[i].img}
                alt={slides[i].tag}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-indigo-900/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-black/40" />

            <motion.div
              key={`card-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="absolute left-5 right-5 bottom-5 glass-dark rounded-2xl p-4 flex items-center gap-3 animate-float-slow"
            >
              <div className="h-10 w-10 shrink-0 rounded-xl gradient-brand grid place-items-center text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0 text-white">
                <div className="text-xs uppercase tracking-widest opacity-80">{slides[i].tag}</div>
                <div className="font-semibold truncate">{slides[i].value}</div>
              </div>
            </motion.div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -left-4 top-10 hidden sm:flex items-center gap-2 glass rounded-2xl px-4 py-2 shadow-xl animate-float-slow"
            >
              <div className="h-8 w-8 rounded-lg bg-success/15 grid place-items-center">
                <BadgeCheck className="h-4 w-4 text-success" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Certified</div>
                <div className="text-xs font-semibold">Verified Programs</div>
              </div>
            </motion.div>

            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {slides.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-white" : "w-3 bg-white/50"}`}
                  aria-label={`slide ${k + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      className="max-w-3xl mx-auto text-center mb-14"
    >
      <motion.div
        variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-primary"
      >
        {eyebrow}
      </motion.div>
      <motion.h2
        variants={{ hidden: { opacity: 0, y: 22, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 font-display font-black text-4xl md:text-5xl tracking-tight"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-muted-foreground text-lg"
        >
          {sub}
        </motion.p>
      )}
    </motion.div>
  );
}

function Features() {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Features"
          title={<>Everything Students <span className="text-gradient">Need</span></>}
          sub="One platform for every step of your career journey — from first lesson to first paycheck."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className={`group relative rounded-3xl ${featureColorStyles[f.color].cardBg} border ${featureColorStyles[f.color].border} p-7 shadow-[0_4px_30px_-12px_rgba(79,70,229,0.08)] hover:shadow-[0_20px_60px_-20px_rgba(79,70,229,0.35)] transition`}
            >
              <div className={`h-12 w-12 rounded-2xl grid place-items-center shadow-lg ${featureColorStyles[f.color].bg} ${featureColorStyles[f.color].text} ${featureColorStyles[f.color].shadow}`}>
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display font-bold text-xl">{f.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


function Products() {
  return (
    <section id="products" className="py-24 md:py-32 bg-white/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Student Store"
          title={<>Essential <span className="text-gradient">student products</span></>}
          sub="Everything you need for campus life — quality items at student-friendly prices."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {products.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl overflow-hidden border border-border bg-card group"
            >
              <div className="h-44 bg-primary relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={400}
                  height={400}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
                <span className="absolute top-3 left-3 text-xs font-semibold uppercase tracking-wider text-white bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">
                  {p.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg">{p.title}</h3>
                <button className="mt-4 w-full rounded-full gradient-brand text-white font-semibold py-2.5 shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition">
                  Shop Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Campus Services"
          title={<>Services built for <span className="text-gradient">student life</span></>}
          sub="Save time with reliable, affordable services you can trust."
        />
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl overflow-hidden border border-border bg-card group shadow-[0_4px_30px_-12px_rgba(79,70,229,0.12)] hover:shadow-[0_28px_70px_-24px_rgba(79,70,229,0.4)] transition-shadow"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-indigo-950/35 group-hover:bg-indigo-950/20 transition-colors" />
                <motion.div
                  whileHover={{ rotate: -6 }}
                  className="absolute bottom-4 left-4 h-14 w-14 rounded-2xl grid place-items-center bg-white/90 backdrop-blur text-primary shadow-lg"
                >
                  <s.icon className="h-7 w-7" />
                </motion.div>
              </div>
              <div className="p-7">
                <h3 className="font-display font-bold text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <button className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CountUp({ value }: { value: string }) {
  const target = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9,]/g, "");
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);

  return (
    <motion.span onViewportEnter={() => setStarted(true)} viewport={{ once: true }}>
      {n.toLocaleString()}{suffix}
    </motion.span>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-white/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Vocational Skills"
          title={<>Learn practical skills that <span className="text-gradient">earn income</span></>}
          sub="Hands-on training in high-demand trades and creative crafts."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {skills.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: (i % 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl overflow-hidden border border-border bg-card group shadow-[0_4px_30px_-14px_rgba(79,70,229,0.12)] hover:shadow-[0_26px_60px_-24px_rgba(79,70,229,0.4)] transition-shadow"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-indigo-950/30 group-hover:bg-indigo-950/15 transition-colors" />
                <div className="absolute bottom-3 left-3 h-10 w-10 rounded-xl grid place-items-center bg-white/90 backdrop-blur text-primary shadow-md">
                  <s.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-base leading-snug">{s.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{s.level}</p>
                <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Enroll <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="mentorship" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Student Benefits"
          title={<>Built to help you <span className="text-gradient">win</span></>}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="rounded-3xl border border-border bg-card p-6 flex gap-4 hover:shadow-lg hover:shadow-indigo-500/10 transition"
            >
              <div className="h-11 w-11 shrink-0 rounded-xl grid place-items-center bg-primary/10 text-primary">
                <b.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold">{b.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{b.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const oppCatStyles: Record<string, string> = {
  Internship: "bg-indigo-500/90 text-white",
  Scholarship: "bg-fuchsia-500/90 text-white",
  Competition: "bg-amber-500/90 text-white",
  Hackathon: "bg-cyan-500/90 text-white",
  Volunteer: "bg-emerald-500/90 text-white",
  Exchange: "bg-violet-500/90 text-white",
  Startup: "bg-rose-500/90 text-white",
  Entrepreneurship: "bg-sky-500/90 text-white",
};

function OpportunityCard({ o, i }: { o: (typeof opportunities)[number]; i: number }) {
  const [applied, setApplied] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 34, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: (i % 3) * 0.09, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      className="relative rounded-3xl overflow-hidden border border-border bg-card group shadow-[0_4px_30px_-14px_rgba(79,70,229,0.14)] hover:shadow-[0_30px_70px_-26px_rgba(79,70,229,0.45)] transition-shadow"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={o.image}
          alt={o.title}
          loading="lazy"
          width={800}
          height={512}
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-indigo-950/45 group-hover:bg-indigo-950/25 transition-colors duration-500" />

        {/* sheen sweep on hover */}
        <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg] bg-white/20 blur-md opacity-0 group-hover:opacity-100 group-hover:translate-x-[260%] transition-all duration-[900ms] ease-out" />

        <motion.span
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 + (i % 3) * 0.09 }}
          className={`absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg backdrop-blur ${oppCatStyles[o.cat] ?? "bg-primary/90 text-white"}`}
        >
          {o.cat}
        </motion.span>

        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-black/35 backdrop-blur px-2.5 py-1.5 rounded-full">
          <Clock className="h-3 w-3" /> {o.deadline}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-lg leading-snug group-hover:text-primary transition-colors">{o.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">Applications close · {o.deadline}</p>

        <motion.button
          onClick={() => setApplied((v) => !v)}
          whileTap={{ scale: 0.96 }}
          aria-pressed={applied}
          className={`relative mt-5 w-full overflow-hidden rounded-full font-semibold py-3 transition-colors duration-300 shadow-lg ${
            applied
              ? "bg-success text-white shadow-emerald-500/30"
              : "gradient-brand text-white shadow-indigo-500/30 group-hover:shadow-indigo-500/50"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {applied ? (
              <motion.span
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center gap-2"
              >
                <Check className="h-4 w-4" /> Application Started
              </motion.span>
            ) : (
              <motion.span
                key="apply"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-center gap-2"
              >
                Apply Now
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.article>
  );
}

function Opportunities() {
  return (
    <section id="opportunities" className="py-24 md:py-32 bg-white/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Opportunities"
          title={<>Handpicked <span className="text-gradient">opportunities</span> updated weekly</>}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((o, i) => (
            <OpportunityCard key={o.title} o={o} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="Loved by students" title={<>Real students, <span className="text-gradient">real outcomes</span></>} />
        <div className="relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl glass p-8 md:p-10 text-center"
            >
              <div className="flex justify-center gap-1 text-yellow-400 mb-4">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-xl md:text-2xl font-display font-semibold leading-snug">
                "{testimonials[i].quote}"
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <div className="h-11 w-11 rounded-full gradient-brand text-white grid place-items-center font-bold">
                  {testimonials[i].initials}
                </div>
                <div className="text-left">
                  <div className="font-semibold">{testimonials[i].name}</div>
                  <div className="text-xs text-muted-foreground">{testimonials[i].uni}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex justify-center gap-1.5">
            {testimonials.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-3 bg-border"}`}
                aria-label={`testimonial ${k + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Community() {
  const chans = [
    { name: "Discord", icon: Discord },
    { name: "Telegram", icon: Telegram },
    { name: "WhatsApp", icon: WhatsApp },
    { name: "LinkedIn", icon: Linkedin },
  ];
  return (
    <section id="community" className="py-24 md:py-32 bg-white/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Community"
          title={<>Join the <span className="text-gradient">Studentico</span> community</>}
          sub="Ambitious students helping each other grow — every day, in every timezone."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {chans.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl p-6 text-white bg-primary shadow-xl shadow-indigo-500/20"
            >
              <div className="h-10 w-10 rounded-xl bg-white/20 grid place-items-center">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="mt-5 font-display font-bold text-xl">{c.name}</div>
              <div className="mt-1 text-sm text-white/80">Join the conversation →</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[36px] gradient-brand p-10 md:p-16 text-white text-center shadow-2xl shadow-indigo-500/30">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-cyan-300/40 blur-3xl" />
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative font-display font-black text-4xl md:text-6xl tracking-tight"
          >
            Start Building Your <br className="hidden md:block" /> Dream Career Today
          </motion.h2>
          <p className="relative mt-6 text-white/85 text-lg max-w-2xl mx-auto">
            Join thousands of students preparing for their future with Studentico.
          </p>
          <div className="relative mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button className="rounded-full bg-white text-primary font-semibold px-8 py-3.5 shadow-xl hover:-translate-y-0.5 transition">
              Join Studentico
            </button>
            <button className="rounded-full border border-white/60 text-white font-semibold px-8 py-3.5 hover:bg-white/10 transition">
              Become a Mentor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { title: "Studentico", links: ["About", "Services", "Contact"] },
    { title: "Resources", links: ["Blog", "Help Center", "Career Guide"] },
    { title: "Quick Links", links: ["Mentorship", "Scholarships", "Internships"] },
  ];
  return (
    <footer className="pt-20 pb-10 bg-[oklch(0.15_0.04_260)] text-white/80">
      <div className="mx-auto max-w-7xl px-6 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display font-extrabold text-xl text-white">
            <img src="/ST-LOGO.png" alt="Studentico logo" className="h-9 w-9 rounded-2xl object-contain" />
            <img src="/STUDENTICO.png" alt="Studentico" className="h-6 object-contain" />
          </div>
          <p className="mt-4 text-sm text-white/60 max-w-sm">
            The all-in-one platform helping students learn, connect and launch their careers.
          </p>
          <form className="mt-6 flex gap-2 max-w-sm" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-sm placeholder:text-white/40 focus:outline-none focus:border-white/40"
            />
            <button className="rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-white">
              Subscribe
            </button>
          </form>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="font-display font-bold text-white">{c.title}</div>
            <ul className="mt-4 space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
        <div>© {new Date().getFullYear()} Studentico. All rights reserved.</div>
        <div className="flex gap-4">
          {[Twitter, Linkedin, Instagram, Facebook, Github].map((Icon, i) => (
            <a key={i} href="#" className="h-9 w-9 rounded-full grid place-items-center bg-white/10 hover:bg-white/20 transition">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
