import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Leaf,
  Sparkles,
  ChevronRight,
  Clock,
  Quote,
  Star,
  GraduationCap,
  Heart,
  TrendingUp,
  Gem,
  MapPin,
  Phone,
  Send,
  Camera,
  MessageCircle,
  Menu,
  X,
  GripVertical,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import logoSoin from "@/assets/logo-soin.png";
import mariamImage from "@/assets/mariam.png";
import bgSoinImage from "@/assets/bgSoinImage.jpg";
import { SkinQuizModal } from "@/components/SkinQuizModal";

const navItems = [
  { label: "Soins", href: "#soins" },
  { label: "À propos", href: "#apropos" },
  { label: "Résultats", href: "#resultats" },
  { label: "Avant/Après", href: "#avant-apres" },
  { label: "Contact", href: "#contact" },
  { label: "Instagram", href: "#instagram" },
];

const services = [
  {
    title: "Nettoyage Profond",
    duration: "45 min",
    price: "À partir de 15 000 FCFA",
    description:
      "Extraction douce des impuretés, désincrustration et purification en profondeur pour une peau nette et respirable.",
    benefits: "Pores resserrés · Teint unifié · Peau lisse",
  },
  {
    title: "Hydrafacial Glow",
    duration: "60 min",
    price: "À partir de 30 000 FCFA",
    description:
      "Le soin signature : nettoyage, exfoliation, extraction et hydratation intense en un seul geste pour un glow immédiat.",
    benefits: "Éclat instantané · Hydratation profonde · Anti-âge",
  },
  {
    title: "Traitement Anti-Taches & Acné",
    duration: "60 min",
    price: "À partir de 25 000 FCFA",
    description:
      "Protocole ciblé pour atténuer les taches pigmentaires et réguler l'acné. Résultats visibles en quelques séances.",
    benefits: "Réduction des taches · Peau clarifiée · Teint lumineux",
  },
  {
    title: "Hydratation Intense",
    duration: "45 min",
    price: "À partir de 20 000 FCFA",
    description:
      "Infusion d'actifs hydratants et repulpants pour les peaux déshydratées. Votre peau retrouve souplesse et douceur.",
    benefits: "Peau repulpée · Confort durable · Glow naturel",
  },
  {
    title: "Jelly Mask & Masques Spécifiques",
    duration: "30 min",
    price: "À partir de 10 000 FCFA",
    description:
      "Masques sensoriels sur-mesure adaptés à votre type de peau. Un moment de détente absolu pour un éclat visible.",
    benefits: "Détente sensorielle · Actifs ciblés · Éclat immédiat",
  },
];

const testimonials = [
  {
    name: "Akossiwa D.",
    treatment: "Hydrafacial Glow",
    quote:
      "Ma peau n'a jamais été aussi lumineuse. Dès la première séance, j'ai vu la différence. Mariam est exceptionnelle !",
    result: "Peau terne -> Glow radieux",
  },
  {
    name: "Ama K.",
    treatment: "Anti-Taches",
    quote:
      "Après 4 séances, mes taches ont nettement diminué. Je me sens enfin confiante sans maquillage.",
    result: "Taches visibles -> Teint unifié",
  },
  {
    name: "Sophie M.",
    treatment: "Nettoyage Profond",
    quote:
      "Un moment de pure détente avec des résultats incroyables. Ma peau respire et les pores sont invisibles.",
    result: "Acné légère -> Peau nette",
  },
];

const beforeAfterCases = [
  {
    before:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=900&auto=format&fit=crop",
    label: "Cliente A. · Anti-Taches & Acné · 4 séances",
  },
  {
    before:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=900&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop",
    label: "Cliente B. · Hydrafacial Glow · 1 séance",
  },
  {
    before:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=900&auto=format&fit=crop",
    after:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=900&auto=format&fit=crop",
    label: "Cliente C. · Nettoyage Profond · 3 séances",
  },
];

const instagramItems = Array.from({ length: 6 }).map((_, index) => ({
  image: `https://images.unsplash.com/photo-${[
    "1512436991641-6745cdb1723f",
    "1521572163474-6864f9cf17ab",
    "1487412720507-e7ab37603c6f",
    "1524504388940-b1c1722653e1",
    "1529626455594-4ff0802cfb7e",
    "1515886657613-9f3515b0c78f",
  ][index]}?q=80&w=600&auto=format&fit=crop`,
  link: "https://instagram.com/soinclinic.tg",
  alt: `Publication Instagram ${index + 1}`,
}));

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: "easeOut" as const },
};

const fadeDown = {
  initial: { opacity: 0, y: -28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.75, ease: "easeOut" as const },
};

const fadeLeft = {
  initial: { opacity: 0, x: -38 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, ease: "easeOut" as const },
};

const fadeRight = {
  initial: { opacity: 0, x: 38 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, ease: "easeOut" as const },
};

function BeforeAfterCard({
  before,
  after,
  label,
}: {
  before: string;
  after: string;
  label: string;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const clip = useMemo(() => `inset(0 ${100 - position}% 0 0)`, [position]);

  const setPctFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const captureEl = () => containerRef.current;

  const onPointerDownTrack = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const root = captureEl();
    if (!root) return;
    draggingRef.current = true;
    root.setPointerCapture(event.pointerId);
    setPctFromClientX(event.clientX);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (!draggingRef.current) return;
    setPctFromClientX(event.clientX);
  };

  const endDrag = (event: React.PointerEvent) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    const root = captureEl();
    if (root) {
      try {
        root.releasePointerCapture(event.pointerId);
      } catch {
        /* déjà libéré */
      }
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Comparateur avant et après. Utilisez les flèches gauche et droite pour ajuster."
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative aspect-[4/5] cursor-ew-resize select-none overflow-hidden rounded-2xl outline-none touch-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:aspect-[16/9]"
        onPointerDown={onPointerDownTrack}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            setPosition((prev) => Math.max(0, prev - 3));
          }
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            setPosition((prev) => Math.min(100, prev + 3));
          }
          if (event.key === "Home") {
            event.preventDefault();
            setPosition(0);
          }
          if (event.key === "End") {
            event.preventDefault();
            setPosition(100);
          }
        }}
      >
        <img
          src={before}
          alt="Avant soin"
          draggable={false}
          className="pointer-events-none h-full w-full object-cover"
        />
        <img
          src={after}
          alt="Après soin"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: clip }}
        />
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-foreground/70 px-3 py-1 text-xs uppercase tracking-widest text-primary-foreground">
          Avant
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-foreground/70 px-3 py-1 text-xs uppercase tracking-widest text-primary-foreground">
          Après
        </span>
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-0 -translate-x-1/2"
          style={{ left: `${position}%` }}
          aria-hidden
        >
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-primary-foreground shadow-sm" />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 z-30 w-12 -translate-x-1/2"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary-foreground bg-gradient-to-br from-primary to-gold text-primary-foreground shadow-lg">
            <GripVertical className="h-5 w-5 opacity-95" aria-hidden />
          </div>
        </div>
        <p className="pointer-events-none absolute bottom-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-foreground/60 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-primary-foreground backdrop-blur-sm sm:text-xs">
          Glissez pour comparer
        </p>
      </div>
      <p className="mt-3 text-center text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function InteractiveImage({
  src,
  alt,
  className,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 });

  return (
    <motion.img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      animate={tilt}
      transition={{ type: "spring", stiffness: 180, damping: 18, mass: 0.45 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        setTilt({
          x: (px - 0.5) * 10,
          y: (py - 0.5) * 10,
          rotateX: (0.5 - py) * 8,
          rotateY: (px - 0.5) * 8,
          scale: 1.03,
        });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 })}
      whileTap={{ scale: 0.99 }}
      style={{ transformStyle: "preserve-3d" }}
    />
  );
}

function Index() {
  const [openMenu, setOpenMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    soin: "",
    message: "",
  });

  const submitForm = (event: FormEvent) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Veuillez renseigner votre nom et téléphone.");
      return;
    }
    const message = encodeURIComponent(
      `Bonjour Soin Clinic, je souhaite réserver.\n\nNom: ${formData.name}\nTéléphone: ${formData.phone}\nEmail: ${formData.email || "Non renseigné"}\nSoin: ${formData.soin || "Non précisé"}\nMessage: ${formData.message || "Aucun"}`
    );
    window.open(`https://wa.me/22897265353?text=${message}`, "_blank");
    toast.success("Votre demande est prête à être envoyée sur WhatsApp.");
    setFormData({ name: "", email: "", phone: "", soin: "", message: "" });
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="bg-background">
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/90 shadow-sm backdrop-blur-md"
            : "bg-transparent shadow-none backdrop-blur-0"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20">
          <a href="#" className="inline-flex items-center gap-3">
            <img
              src={logoSoin}
              alt="Logo Soin Clinic"
              className="h-24 w-24 rounded-full border-0 object-cover outline-none ring-0 md:h-28 md:w-28"
              loading="eager"
            />
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans-body text-sm tracking-wide text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://wa.me/22897265353"
              target="_blank"
              rel="noreferrer"
              className="btn-cta px-5 py-2 text-sm font-medium tracking-wide"
            >
              Réserver
            </a>
          </nav>
          <button onClick={() => setOpenMenu((prev) => !prev)} className="md:hidden">
            {openMenu ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {openMenu && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="border-t border-border bg-background px-6 py-5 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setOpenMenu(false)}>
                    {item.label}
                  </a>
                ))}
                <a href="https://wa.me/22897265353" className="btn-cta px-5 py-2 text-center text-sm font-medium">
                  Réserver
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <img
          src={bgSoinImage}
          className="absolute inset-0 h-full w-full object-cover"
          alt="Peau radieuse"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-background/80" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-sm uppercase tracking-[0.3em] text-primary-foreground/80 md:text-base">
            Institut de Soins du Visage · Lomé
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9 }} className="mt-5 text-4xl font-medium text-primary-foreground md:text-6xl lg:text-7xl">
            Votre peau mérite <em className="text-primary-foreground">l'excellence suisse</em> à Lomé
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="mx-auto mt-6 max-w-2xl text-base text-primary-foreground/80 md:text-lg">
            Soin Clinic par Mariam — Soins du visage experts & glow naturel visible dès la première séance.
          </motion.p>
        </div>
      </section>

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <motion.p {...fadeDown} className="text-xs uppercase tracking-[0.25em] text-primary">Notre philosophie</motion.p>
          <motion.h2 {...fadeUp} className="mt-3 text-3xl text-foreground md:text-5xl">L'Art du <em className="text-primary">Glow</em></motion.h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-14">
            {[
              { icon: Award, title: "Expertise Suisse", text: "Protocoles certifiés et formation internationale pour des soins d'exception." },
              { icon: Leaf, title: "Soins Naturels", text: "Des actifs doux et efficaces qui respectent votre peau et révèlent son éclat." },
              { icon: Sparkles, title: "Résultats Visibles", text: "Un glow naturel et durable, visible dès la première séance." },
            ].map((item: { icon: LucideIcon; title: string; text: string }, index) => (
              <motion.div
                key={item.title}
                {...(index % 2 === 0 ? fadeLeft : fadeRight)}
                transition={{ delay: index * 0.12, duration: 0.8, ease: "easeOut" }}
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-serif-display text-lg font-medium">{item.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="apropos" className="bg-secondary/40 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
          <motion.div {...fadeLeft}>
            <InteractiveImage
              src={mariamImage}
              alt="Mariam"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </motion.div>
          <motion.div {...fadeRight}>
            <p className="text-xs uppercase tracking-[0.25em] text-primary">À propos</p>
            <h2 className="mt-3 text-4xl">Mariam, votre experte en <em className="text-primary">beauté naturelle</em></h2>
            <p className="mt-4 text-muted-foreground">Diplômée en Suisse en soins esthétiques avancés, Mariam a fondé Soin Clinic avec une vision claire : offrir aux femmes de Lomé un accès aux protocoles de soins performants.</p>
          </motion.div>
        </div>
      </section>

      <section id="soins" className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2 {...fadeUp} className="text-center text-4xl">Nos <em className="text-primary">Soins</em></motion.h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.article
                key={service.title}
                {...(i % 2 === 0 ? fadeLeft : fadeRight)}
                transition={{ delay: i * 0.08, duration: 0.75, ease: "easeOut" }}
                className="rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-display text-lg">{service.title}</h3>
                  <ChevronRight className="text-muted-foreground" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{service.description}</p>
                <p className="mt-3 text-xs text-accent-foreground/70">{service.benefits}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{service.duration}</span>
                  <span className="font-medium">{service.price}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="resultats" className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2 {...fadeUp} className="text-center text-4xl">Résultats <em className="text-primary">Visibles</em></motion.h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <motion.article
                key={item.name}
                {...(i % 2 === 0 ? fadeLeft : fadeRight)}
                transition={{ delay: i * 0.12, duration: 0.8, ease: "easeOut" }}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <Quote className="h-8 w-8 text-primary/30" />
                <p className="mt-4 italic text-muted-foreground">{item.quote}</p>
                <div className="mt-4 flex gap-1">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-gold text-gold" />)}</div>
                <p className="mt-3 font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.treatment}</p>
                <p className="text-sm text-primary">{item.result}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="avant-apres" className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2 {...fadeUp} className="text-center text-4xl">Avant / <em className="text-primary">Après</em></motion.h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {beforeAfterCases.map((entry, i) => (
              <motion.div
                key={entry.label}
                {...(i % 2 === 0 ? fadeLeft : fadeRight)}
                transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
              >
                <BeforeAfterCard before={entry.before} after={entry.after} label={entry.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2 {...fadeUp} className="text-center text-4xl">Pourquoi choisir <em className="text-primary">Soin Clinic</em></motion.h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: GraduationCap, title: "Expertise Certifiée" },
              { icon: Heart, title: "Écoute Personnalisée" },
              { icon: TrendingUp, title: "Résultats Prouvés" },
              { icon: Gem, title: "Confort Premium" },
            ].map((item: { icon: LucideIcon; title: string }, i) => (
              <motion.div
                key={item.title}
                {...(i % 2 === 0 ? fadeLeft : fadeRight)}
                transition={{ delay: i * 0.08, duration: 0.75, ease: "easeOut" }}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20"><item.icon className="h-5 w-5 text-accent-foreground" /></div>
                <h3 className="mt-4 text-lg">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-secondary/40 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          <motion.form {...fadeLeft} onSubmit={submitForm} className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-3xl">Prendre <em className="text-primary">Rendez-vous</em></h2>
            <div className="mt-5 space-y-3">
              <input required placeholder="Nom complet*" value={formData.name} onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))} className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm" />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm" />
              <input required placeholder="+228 XX XXX XXX" value={formData.phone} onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))} className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm" />
              <select value={formData.soin} onChange={(e) => setFormData((prev) => ({ ...prev, soin: e.target.value }))} className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm">
                <option value="">Soin souhaité</option>
                {services.map((service) => <option key={service.title}>{service.title}</option>)}
              </select>
              <textarea rows={3} placeholder="Message" value={formData.message} onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))} className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm" />
            </div>
            <button type="submit" className="btn-cta mt-5 px-6 py-3 text-sm"><Send className="mr-2 h-4 w-4" />Envoyer sur WhatsApp</button>
          </motion.form>
          <motion.aside {...fadeRight} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-2xl">Informations</h3>
            <div className="mt-5 space-y-4 text-sm text-muted-foreground">
              <p className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />Caisse Cité Millénium, Lomé, Togo</p>
              <a href="tel:+22897265353" className="inline-flex items-center gap-2"><Phone className="h-4 w-4" />+228 97 265 353</a>
              <p className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />Lun – Sam : 9h00 – 18h00</p>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border">
              <iframe className="h-52 w-full" loading="lazy" src="https://maps.google.com/maps?q=Lome%20Togo&t=&z=13&ie=UTF8&iwloc=&output=embed" />
            </div>
          </motion.aside>
        </div>
      </section>

      <section id="instagram" className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.h2 {...fadeUp} className="text-center text-4xl">Suivez notre <em className="text-primary">Instagram</em></motion.h2>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 md:gap-4">
            {instagramItems.map((item, i) => (
              <motion.a
                key={`${item.alt}-${i}`}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                {...(i % 2 === 0 ? fadeLeft : fadeRight)}
                transition={{ delay: i * 0.05, duration: 0.65, ease: "easeOut" }}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <InteractiveImage src={item.image} alt={item.alt} className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-foreground/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <Camera className="h-6 w-6 text-primary-foreground" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-foreground py-16 text-primary-foreground/80">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
          <div className="inline-flex items-center gap-3">
            <img
              src={logoSoin}
              alt="Logo Soin Clinic"
              className="h-28 w-28 rounded-full border-0 object-cover outline-none ring-0 md:h-32 md:w-32"
              loading="lazy"
            />
          </div>
          <div className="space-y-2">{navItems.map((item) => <a key={item.href} href={item.href} className="block text-sm">{item.label}</a>)}</div>
          <a href="https://instagram.com/soinclinic.tg" className="inline-flex items-center gap-2"><Camera className="h-4 w-4" />@soinclinic.tg</a>
        </div>
        <p className="mt-8 text-center text-xs text-primary-foreground/40">© {new Date().getFullYear()} Soin Clinic par Mariam. Tous droits réservés.</p>
      </footer>

      <SkinQuizModal />

      <a href="https://wa.me/22897265353" target="_blank" rel="noreferrer" className="btn-cta-icon animate-pulse-glow fixed bottom-6 right-6 z-50 h-14 w-14">
        <MessageCircle className="h-6 w-6" />
      </a>
    </main>
  );
}

export default Index;
