import {
  useState,
  useEffect,
  useRef,
  type InputHTMLAttributes,
  type FormEvent,
  type ReactNode,
  type PointerEvent as ReactPointerEvent
} from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useMotionTemplate,
  useReducedMotion,
  type Variants
} from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  BriefcaseBusiness,
  GraduationCap,
  Users,
  Menu,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  ChevronRight,
  X,
  Code2,
  Laptop,
  Target,
  Search,
  MapPin,
  Clock,
  Building2,
  Plus,
  Send,
  Filter,
  Star,
  ShieldCheck,
  Quote,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserRound,
  ChevronDown,
  Rocket,
  BadgeCheck,
  Zap,
  Compass,
  Pause,
  Play,
  Bookmark,
  LogOut,
  PhoneCall,
  Phone,
  Loader2,
  Sun,
  Moon
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "./lib/auth";
import { api } from "./lib/api";

// Automatically handles both localhost and GitHub Pages.
const baseUrl = (import.meta as ImportMeta & { env: { BASE_URL: string } }).env.BASE_URL;
const logoSrc = `${baseUrl}vyom-logo.png`;
// White version of the logo, for dark backgrounds (header, hero)
const logoLightSrc = `${baseUrl}vyom-logo-light.png`;

function SkyCloudsBackground() {
  return (
    <div className="sky-backdrop" aria-hidden="true">
      <div className="sky-sun-glow" />
      <div className="cloud cloud--far-1" />
      <div className="cloud cloud--far-2" />
      <div className="cloud cloud--mid-1" />
      <div className="cloud cloud--mid-2" />
      <div className="cloud cloud--near-1" />
      <div className="cloud cloud--near-2" />
    </div>
  );
}

type PasswordInputProps = InputHTMLAttributes<HTMLInputElement> & {
  isLight: boolean;
};

function PasswordInput({ isLight, className = "", ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative flex items-center w-full">
      <input
        {...props}
        type={visible ? "text" : "password"}
        className={`w-full pr-11 ${className}`}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide password" : "Show password"}
        title={visible ? "Hide password" : "Show password"}
        className={`absolute right-3 p-1 rounded-md transition-colors cursor-pointer ${
          isLight
            ? "text-slate-600 hover:text-red-600"
            : "text-slate-400 hover:text-orange-400"
        }`}
      >
        {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

/* ==================================================
   A. WEBSITE DATA  (edit texts and lists here)
================================================== */

interface PathwayStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  topics: string[];
}

interface ProgramItem {
  icon: typeof BrainCircuit;
  title: string;
  description: string;
  stages: PathwayStage[];
}

const programs: ProgramItem[] = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Explore AI fundamentals and understand how intelligent systems are transforming industries.",
    stages: [
      {
        id: "ai-1",
        step: "01",
        title: "AI Foundations",
        summary:
          "Understand what makes systems intelligent, core AI terminology, and how real-world automation works.",
        topics: ["Problem formulation", "Search & reasoning basics", "Ethics & responsible AI"]
      },
      {
        id: "ai-2",
        step: "02",
        title: "Core Systems",
        summary:
          "Explore decision-making pipelines, perception tasks, and how data flows through modern AI workflows.",
        topics: ["Computer vision & NLP overview", "Knowledge representation", "AI tool ecosystems"]
      },
      {
        id: "ai-3",
        step: "03",
        title: "Applied Practice",
        summary:
          "Connect concepts to industry use cases across operations, product design, and career readiness.",
        topics: ["Industry case studies", "Solution architecture", "Hands-on mini builds"]
      }
    ]
  },
  {
    icon: Laptop,
    title: "Generative AI",
    description:
      "Discover LLMs, AI tools, prompt engineering and practical generative AI applications.",
    stages: [
      {
        id: "genai-1",
        step: "01",
        title: "LLM Foundations",
        summary:
          "Learn how large language models work under the hood—tokens, context windows, and model capabilities.",
        topics: ["How LLMs generate text", "Multimodal models", "Strengths & limitations"]
      },
      {
        id: "genai-2",
        step: "02",
        title: "Prompt Engineering",
        summary:
          "Master structured prompting, role framing, few-shot examples, and reliable output formatting.",
        topics: ["Structured prompt design", "Chain-of-thought workflows", "Evaluation & refinement"]
      },
      {
        id: "genai-3",
        step: "03",
        title: "Applied GenAI",
        summary:
          "Build practical AI-assisted workflows, content pipelines, and assistant prototypes for real tasks.",
        topics: ["Workflow automation", "Knowledge-grounded Q&A", "Productivity & creative tools"]
      }
    ]
  },
  {
    icon: Code2,
    title: "Machine Learning",
    description:
      "Learn algorithms, data-driven models and the technology behind intelligent predictions.",
    stages: [
      {
        id: "ml-1",
        step: "01",
        title: "Data & Python Prep",
        summary:
          "Work with structured datasets, clean inputs, and understand features that power predictions.",
        topics: ["Data exploration & cleaning", "Feature thinking", "Train / test splitting"]
      },
      {
        id: "ml-2",
        step: "02",
        title: "Algorithms & Models",
        summary:
          "Compare supervised and unsupervised approaches including regression, classification, and clustering.",
        topics: ["Linear & tree-based models", "Pattern discovery", "Model tuning basics"]
      },
      {
        id: "ml-3",
        step: "03",
        title: "Prediction & Evaluation",
        summary:
          "Measure accuracy, avoid overfitting, and translate model outputs into reliable decisions.",
        topics: ["Validation metrics", "Error analysis", "Practical prediction workflows"]
      }
    ]
  }
];

const navItems: [string, string][] = [
  ["Home", "#home"],
  ["Programs", "#programs"],
  ["Jobs & Careers", "#jobs"],
  ["About Us", "#about"],
  ["Feedback", "#feedback"]
];

/* Trust strip shown under the hero buttons.
   Update these with real numbers (learners trained, ratings, partners)
   once you have them - only publish figures you can stand behind. */
const trustPoints = [
  { icon: BrainCircuit, label: "3 AI learning pathways" },
  { icon: Zap, label: "Practical, hands-on approach" },
  { icon: BadgeCheck, label: "Beginner friendly" }
];

/* Interactive audience switcher options for #explore */
const audienceTracks = [
  {
    icon: GraduationCap,
    title: "For Students",
    summary:
      "Start from the fundamentals with guided AI pathways, practical exercises, and career-oriented skill building.",
    ctaLabel: "Create Student Account",
    action: "student" as const
  },
  {
    icon: BriefcaseBusiness,
    title: "For Professionals",
    summary:
      "Upskill with Generative AI tools, modern workflows, and emerging career opportunities designed for working schedules.",
    ctaLabel: "Explore Pathways",
    action: "programs" as const
  },
  {
    icon: Users,
    title: "For Trainers",
    summary:
      "Join Vyom Academy's mentor community to share industry knowledge, guide learners, and shape future-ready talent.",
    ctaLabel: "Open Trainer Portal",
    action: "trainer" as const
  }
];

/* Floating chips around the hero logo card (interactive triggers) */
const heroChips = [
  {
    icon: BrainCircuit,
    label: "AI Skills",
    hint: "View pathways",
    position: "-left-3 top-10 md:-left-5 xl:-left-10",
    float: "animate-float-slow",
    target: "programs" as const
  },
  {
    icon: Rocket,
    label: "Career Ready",
    hint: "Explore roles",
    position: "-right-3 top-1/2 md:-right-4 xl:-right-8",
    float: "animate-float-delay",
    target: "jobs" as const
  },
  {
    icon: Users,
    label: "Expert Mentors",
    hint: "Trainer portal",
    position: "-bottom-4 left-6 sm:left-2",
    float: "animate-float",
    target: "trainer" as const
  }
];

/* Subtle cubic-bezier easing for coordinated hero entrance animations */
const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08
    }
  }
};

const heroFadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: HERO_EASE }
  }
};

const heroTrustListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

const heroTrustItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: HERO_EASE }
  }
};

interface JobFormData {
  title: string;
  company: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  applyUrl: string;
}

interface JobListing extends JobFormData {
  id: number;
}

interface FeedbackReview {
  id: number;
  name: string;
  course: string;
  rating: number;
  message: string;
  date: string;
}

const emptyJobForm: JobFormData = {
  title: "",
  company: "",
  location: "",
  type: "Full-time",
  experience: "",
  description: "",
  applyUrl: ""
};

/* Shared input / label styles (used by the forms below) */
const labelCls = "mb-2 block text-sm font-semibold text-[#102B50]";
const jobInputCls =
  "w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B28A36]";
const feedbackInputCls =
  "w-full rounded-lg border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-[#B28A36]";
const authInputCls =
  "w-full rounded-xl border border-slate-200 py-3.5 pl-11 text-sm outline-none transition focus:border-[#B28A36] focus:ring-2 focus:ring-[#D7B45A]/15";

/* ==================================================
   B. SITE-WIDE EFFECTS
================================================== */

/* B1. SITE BACKGROUND
   One fixed layer behind the WHOLE page:
   moving gradient, gliding grid, drifting gold/orange/blue orbs, a sweeping
   light beam, a mouse spotlight, and a network of dots that drift, react to
   the cursor, shift slightly when you scroll, and send tiny gold signals
   along their lines. Responds to CTA hover boost & footer Pause Motion toggle. */
function SiteBackground({
  paused,
  boostActive
}: {
  paused: boolean;
  boostActive: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const orbsRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  const boostRef = useRef(boostActive);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    boostRef.current = boostActive;
  }, [boostActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const LINK_DISTANCE = 140;
    const MOUSE_DISTANCE = 180;

    interface NodeDot {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      z: number;
      gold: boolean;
    }

    interface Pulse {
      a: NodeDot;
      b: NodeDot;
      t: number;
    }

    let width = 0;
    let height = 0;
    let nodes: NodeDot[] = [];
    let pulses: Pulse[] = [];
    let frameId = 0;
    let scrollY = window.scrollY;
    let lastPulse = 0;
    const mouse = { x: 0, y: 0, active: false };

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.round((width * height) / 14000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.4 + 0.8,
        z: Math.random() * 0.7 + 0.3,
        gold: Math.random() < 0.22
      }));
    }

    function draw(time: number, frozen = false) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const speedMult = boostRef.current ? 1.35 : 1;

      const pts = nodes.map((n) => {
        const py =
          (((n.y - scrollY * 0.1 * n.z) % height) + height) % height;

        if (!frozen) {
          if (mouse.active) {
            const dx = n.x - mouse.x;
            const dy = py - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < MOUSE_DISTANCE && dist > 1) {
              const push = (1 - dist / MOUSE_DISTANCE) * 0.9;
              n.x += (dx / dist) * push;
              n.y += (dy / dist) * push;
            }
          }

          n.x += n.vx * speedMult;
          n.y += n.vy * speedMult;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }
        return { x: n.x, y: py, n };
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DISTANCE) {
            const baseAlpha = boostRef.current ? 0.34 : 0.28;
            const alpha = (1 - dist / LINK_DISTANCE) * baseAlpha;
            ctx.strokeStyle =
              a.n.gold || b.n.gold
                ? `rgba(215,180,90,${alpha})`
                : `rgba(147,180,255,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (mouse.active) {
        for (const p of pts) {
          const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (dist < MOUSE_DISTANCE) {
            ctx.strokeStyle = `rgba(233,205,131,${(1 - dist / MOUSE_DISTANCE) * 0.55})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      const pulseInterval = boostRef.current ? 260 : 700;
      if (!frozen && time - lastPulse > pulseInterval && pts.length > 1) {
        lastPulse = time;
        const a = pts[Math.floor(Math.random() * pts.length)];
        let best: (typeof pts)[number] | null = null;
        let bestDist = LINK_DISTANCE;
        for (const b of pts) {
          if (b === a) continue;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < bestDist) {
            bestDist = d;
            best = b;
          }
        }
        if (best) pulses.push({ a: a.n, b: best.n, t: 0 });
      }
      pulses = pulses.filter((p) => p.t < 1);
      for (const p of pulses) {
        if (!frozen) p.t += boostRef.current ? 0.036 : 0.025;
        const ax = p.a.x;
        const ay = (((p.a.y - scrollY * 0.1 * p.a.z) % height) + height) % height;
        const bx = p.b.x;
        const by = (((p.b.y - scrollY * 0.1 * p.b.z) % height) + height) % height;
        const x = ax + (bx - ax) * p.t;
        const y = ay + (by - ay) * p.t;
        ctx.fillStyle = "rgba(255,210,120,0.95)";
        ctx.shadowColor = "rgba(255,170,60,0.9)";
        ctx.shadowBlur = boostRef.current ? 16 : 12;
        ctx.beginPath();
        ctx.arc(x, y, boostRef.current ? 2.8 : 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (const p of pts) {
        ctx.fillStyle = p.n.gold
          ? "rgba(233,205,131,0.9)"
          : "rgba(190,210,255,0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(time: number) {
      if (!document.hidden) {
        draw(time, pausedRef.current);
      }
      frameId = requestAnimationFrame(loop);
    }

    function onPointerMove(e: PointerEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      const spot = spotRef.current;
      if (spot) {
        spot.style.setProperty("--mx", `${e.clientX}px`);
        spot.style.setProperty("--my", `${e.clientY}px`);
        spot.classList.add("is-active");
      }
    }

    function onPointerOut(e: globalThis.MouseEvent) {
      if (!e.relatedTarget) {
        mouse.active = false;
        spotRef.current?.classList.remove("is-active");
      }
    }

    function onScroll() {
      scrollY = window.scrollY;
      orbsRef.current?.style.setProperty("--sy", String(scrollY));
    }

    resize();
    onScroll();
    draw(0, true);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!reduceMotion) {
      frameId = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseout", onPointerOut);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseout", onPointerOut);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="site-gradient absolute inset-0" />
      <div className="site-grid absolute inset-0" />
      <div ref={orbsRef} className="site-orbs absolute inset-0">
        <div className="site-orb site-orb-gold" />
        <div className="site-orb site-orb-orange" />
        <div className="site-orb site-orb-blue" />
      </div>
      <div className="site-beam absolute inset-0" />
      <div ref={spotRef} className="site-spot absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/* B2. CURSOR GLOW
   A small gold dot plus a trailing ring that follows the mouse across the
   whole page and grows over links and buttons.
   Only shown on devices with a real mouse; the normal cursor stays visible. */
function CursorGlow({ paused }: { paused: boolean }) {
  const [enabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [onTarget, setOnTarget] = useState(false);
  const [shown, setShown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 140, damping: 18, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 140, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!enabled || paused) return undefined;
    function onMove(e: PointerEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
      setOnTarget(
        Boolean(
          e.target instanceof Element &&
            e.target.closest(
              "a, button, input, select, textarea, label, [role='button']"
            )
        )
      );
    }
    function onLeaveWindow(e: globalThis.MouseEvent) {
      if (!e.relatedTarget) setShown(false);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeaveWindow);
    };
  }, [enabled, paused, x, y]);

  if (!enabled || paused) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-9 w-9 rounded-full border border-[#D7B45A] bg-[#D7B45A]/10"
        style={{ x: ringX, y: ringY, marginLeft: -18, marginTop: -18 }}
        animate={{ scale: onTarget ? 1.7 : 1, opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-[#D7B45A]"
        style={{ x, y, marginLeft: -4, marginTop: -4 }}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}

/* B3. TILT CARD
   Tilts its children in 3D toward the mouse and shifts a subtle gold-orange
   radial spotlight across the surface as it tilts. */
function TiltCard({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 150, damping: 14 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 14 });
  const smoothSpotX = useSpring(spotX, { stiffness: 180, damping: 20 });
  const smoothSpotY = useSpring(spotY, { stiffness: 180, damping: 20 });
  const smoothOpacity = useSpring(spotOpacity, { stiffness: 180, damping: 22 });

  const dynamicSpotlight = useMotionTemplate`radial-gradient(280px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(233, 205, 131, 0.22), rgba(255, 122, 26, 0.08) 45%, transparent 72%)`;

  function onMove(e: ReactPointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rotateY.set((nx - 0.5) * 16);
    rotateX.set(-(ny - 0.5) * 16);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
    spotOpacity.set(1);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
    spotX.set(50);
    spotY.set(50);
    spotOpacity.set(0);
  }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      className={`relative rounded-3xl ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: dynamicSpotlight, opacity: smoothOpacity }}
        className="pointer-events-none absolute inset-0 rounded-3xl"
      />
      {children}
    </motion.div>
  );
}

/* ==================================================
   C. SHARED PIECES
================================================== */

/* C1. FLOATING WHITE BOX
   Slides up when scrolled into view, lifts on hover.
   Style (white, orange top edge, gold glow) is `.float-box` in index.css.
   Set lift={false} for big boxes that hold forms. */
function FloatBox({
  children,
  className = "",
  delay = 0,
  lift = true
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  lift?: boolean;
}) {
  return (
    <motion.div
      className={`float-box ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay }}
      whileHover={lift ? { y: -6, transition: { duration: 0.25 } } : undefined}
    >
      {children}
    </motion.div>
  );
}

/* C2. SECTION HEADING for text that sits directly on the dark background */
function SectionHeading({
  eyebrow,
  title,
  text,
  center = false
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : ""}>
      <span className="font-mono-label text-xs font-semibold tracking-[3px] text-[#D7B45A]">
        {eyebrow}
      </span>
      <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
        {title}
      </h2>
      {text && (
        <p className="mt-5 max-w-xl leading-7 text-blue-100/75 md:mx-0">
          {text}
        </p>
      )}
    </div>
  );
}

/* C2b. CUSTOM ANIMATED SVG EMBLEMS FOR THE 3 LEARNING PATHWAYS */
function PathwayEmblem({ title }: { title: string }) {
  if (title === "Artificial Intelligence") {
    return (
      <svg
        viewBox="0 0 36 36"
        className="h-8 w-8 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <g className="stroke-[#93B4FF]/45 transition-colors duration-300 group-hover:stroke-[#D7B45A]/80" strokeWidth="1.5">
          <line x1="8" y1="10" x2="18" y2="18" />
          <line x1="28" y1="10" x2="18" y2="18" />
          <line x1="8" y1="26" x2="18" y2="18" />
          <line x1="28" y1="26" x2="18" y2="18" />
          <line x1="8" y1="10" x2="28" y2="10" />
          <line x1="8" y1="26" x2="28" y2="26" />
        </g>
        <circle cx="8" cy="10" r="2.6" className="fill-[#D7B45A]" />
        <circle cx="28" cy="10" r="2.6" className="fill-[#E8CA7A]" />
        <circle cx="8" cy="26" r="2.6" className="fill-[#E8CA7A]" />
        <circle cx="28" cy="26" r="2.6" className="fill-[#D7B45A]" />
        <motion.circle
          cx="18"
          cy="18"
          r="4"
          className="fill-[#FF7A1A]"
          animate={{ scale: [1, 1.18, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }

  if (title === "Generative AI") {
    return (
      <svg
        viewBox="0 0 36 36"
        className="h-8 w-8 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M18 5 L21 15 L31 18 L21 21 L18 31 L15 21 L5 18 L15 15 Z"
          className="fill-[#D7B45A]/20 stroke-[#D7B45A]"
          strokeWidth="1.6"
          strokeLinejoin="round"
          animate={{ scale: [0.95, 1.06, 0.95], rotate: [0, 6, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="28"
          cy="8"
          r="2"
          className="fill-[#FF7A1A]"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="9" cy="27" r="1.8" className="fill-[#93B4FF]" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      className="h-8 w-8 overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 28 H30 M6 28 V7"
        className="stroke-[#93B4FF]/45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <motion.path
        d="M8 24 C13 23, 16 15, 21 14 C25 13, 27 9, 30 8"
        className="stroke-[#D7B45A]"
        strokeWidth="2.1"
        strokeLinecap="round"
        initial={{ pathLength: 0.7 }}
        animate={{ pathLength: [0.65, 1, 0.65] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="11" cy="21" r="2" className="fill-[#FF7A1A]" />
      <circle cx="18" cy="16" r="2" className="fill-[#E8CA7A]" />
      <circle cx="25" cy="11" r="2" className="fill-[#D7B45A]" />
    </svg>
  );
}

/* C2c. HERO ORBITAL CONSTELLATION RINGS (subtle rotating SVG rings behind hero logo) */
function HeroOrbitalRings() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 460 460"
        className="h-[118%] w-[118%] max-w-none opacity-80"
        fill="none"
      >
        {/* Outer rotating gold-dashed orbit */}
        <g className="animate-orbit-cw">
          <circle
            cx="230"
            cy="230"
            r="208"
            stroke="rgba(215, 180, 90, 0.24)"
            strokeWidth="1.2"
            strokeDasharray="8 12"
          />
          <circle cx="230" cy="22" r="4.5" fill="#D7B45A" />
          <circle cx="438" cy="230" r="3" fill="#FF7A1A" />
        </g>

        {/* Inner counter-rotating blue/gold orbit */}
        <g className="animate-orbit-ccw">
          <circle
            cx="230"
            cy="230"
            r="164"
            stroke="rgba(147, 180, 255, 0.18)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <circle cx="114" cy="114" r="3.5" fill="#93B4FF" />
          <circle cx="346" cy="346" r="3.5" fill="#E8CA7A" />
        </g>
      </svg>
    </div>
  );
}

/* C2d. RIGHT-EDGE CONSTELLATION SECTION RAIL (desktop) */
function ConstellationRail({
  activeSection,
  items
}: {
  activeSection: string;
  items: [string, string][];
}) {
  return (
    <aside
      aria-label="Section quick navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
    >
      {items.map(([label, href]) => {
        const isActive = activeSection === href;
        return (
          <a
            key={href}
            href={href}
            aria-label={`Jump to ${label}`}
            className="group flex items-center gap-3 py-1"
          >
            <span
              className={`font-mono-label rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wider backdrop-blur-md transition-all duration-200 ${
                isActive
                  ? "border-[#D7B45A]/50 bg-[#050f22]/90 text-[#E8CA7A] opacity-100"
                  : "pointer-events-none translate-x-2 border-white/15 bg-[#050f22]/85 text-blue-100/80 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {label}
            </span>
            <span className="relative flex h-3.5 w-3.5 items-center justify-center">
              {isActive && (
                <span className="absolute inline-flex h-4 w-4 animate-ping rounded-full bg-[#D7B45A]/45" />
              )}
              <span
                className={`relative block rounded-full transition-all duration-200 ${
                  isActive
                    ? "h-2.5 w-2.5 bg-[#D7B45A] shadow-[0_0_12px_rgba(215,180,90,0.9)]"
                    : "h-1.5 w-1.5 bg-blue-200/40 group-hover:h-2 group-hover:w-2 group-hover:bg-[#E8CA7A]"
                }`}
              />
            </span>
          </a>
        );
      })}
    </aside>
  );
}

/* C2e. INTERACTIVE "HOW AI CONNECTS IDEAS" CONCEPT FLOW CARD (Zero Fake Data) */
const conceptModes = [
  {
    id: "genai",
    label: "Text & Prompts",
    pathway: "Generative AI",
    inputNode: "Prompt & Context",
    processNode: "LLM Attention & Tokens",
    outputNode: "Structured Generation",
    caption:
      "Clear instructions and context flow through language-model layers to draft, summarize, and automate tasks."
  },
  {
    id: "ml",
    label: "Patterns & Data",
    pathway: "Machine Learning",
    inputNode: "Clean Features & Data",
    processNode: "Algorithm Training",
    outputNode: "Calibrated Prediction",
    caption:
      "Historical features train mathematical models to uncover trends and forecast outcomes on new inputs."
  },
  {
    id: "ai",
    label: "Intelligent Systems",
    pathway: "Artificial Intelligence",
    inputNode: "Signals & Environment",
    processNode: "Reasoning & Decision Loop",
    outputNode: "Autonomous Action",
    caption:
      "Perception, logic, and learned models combine to solve multi-step problems across real-world tools."
  }
] as const;

function ConceptFlowPreview({
  onSelectPathway
}: {
  onSelectPathway: (title: string) => void;
}) {
  const [activeId, setActiveId] = useState<(typeof conceptModes)[number]["id"]>("genai");
  const mode = conceptModes.find((m) => m.id === activeId) ?? conceptModes[0];

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-white/12 bg-[#040c1d]/85 p-6 text-white shadow-2xl backdrop-blur-md md:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <span className="font-mono-label text-[11px] font-semibold tracking-[2.5px] text-[#D7B45A]">
            CONCEPT VISUALIZER
          </span>
          <h3 className="font-display mt-1.5 text-xl font-bold text-white md:text-2xl">
            How AI Connects Ideas
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {conceptModes.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "text-[#102B50]"
                    : "border border-white/15 bg-white/[0.04] text-blue-100/80 hover:border-[#D7B45A]/60 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="concept-mode-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#D7B45A]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated SVG + Node Flow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="mt-7"
        >
          <div className="relative grid items-center gap-4 md:grid-cols-3">
            {/* Connecting dashed signal rail on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-1/2 hidden -translate-y-1/2 md:block"
            >
              <div className="h-0.5 w-full bg-gradient-to-r from-[#93B4FF]/35 via-[#D7B45A]/80 to-[#FF7A1A]/60" />
            </div>

            {[
              { step: "INPUT", label: mode.inputNode, dot: "bg-[#93B4FF]" },
              { step: "PROCESS", label: mode.processNode, dot: "bg-[#D7B45A]" },
              { step: "OUTPUT", label: mode.outputNode, dot: "bg-[#FF7A1A]" }
            ].map((node, i) => (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: i * 0.07 }}
                className="relative z-10 rounded-2xl border border-white/12 bg-[#081732] p-4 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-[10px] font-semibold tracking-[2px] text-blue-100/55">
                    {node.step}
                  </span>
                  <span className={`h-2.5 w-2.5 rounded-full ${node.dot}`} />
                </div>
                <p className="mt-2 text-sm font-bold text-white">
                  {node.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-xs leading-6 text-blue-100/75 sm:text-sm">
              {mode.caption}
            </p>
            <button
              type="button"
              onClick={() => onSelectPathway(mode.pathway)}
              className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-[#D7B45A] transition hover:text-[#FFE7A8]"
            >
              Open {mode.pathway} Map
              <ArrowRight size={15} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* C3. INTERACTIVE PATHWAY CONCEPT MAP MODAL
   Opens from "Learn More" on any of the 3 Learning Pathway cards.
   Displays an interactive connected-node map matching SiteBackground. */
function PathwayModal({
  program,
  onClose,
  onEnroll
}: {
  program: ProgramItem;
  onClose: () => void;
  onEnroll: (courseTitle: string) => void;
}) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const Icon = program.icon;
  const activeStage = program.stages[activeStageIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[140] flex items-center justify-center overflow-y-auto bg-[#020814]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.97 }}
        transition={{ duration: 0.25, ease: HERO_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#071327] text-white shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-2 text-blue-100 transition hover:bg-white/20 hover:text-white"
          aria-label="Close pathway overview"
        >
          <X size={20} />
        </button>

        {/* Top header */}
        <div className="border-b border-white/10 bg-gradient-to-br from-[#040c1c] to-[#0b1d3d] px-6 py-7 md:px-9">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D7B45A]/30 bg-[#0d2246] text-[#D7B45A]">
              <Icon size={28} />
            </div>
            <div>
              <span className="font-mono-label text-[11px] font-semibold tracking-[3px] text-[#D7B45A]">
                LEARNING PATHWAY MAP
              </span>
              <h3 className="font-display mt-1 text-2xl font-bold text-white md:text-3xl">
                {program.title}
              </h3>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100/75">
            {program.description}
          </p>
        </div>

        {/* Connected-node concept graph */}
        <div className="px-6 py-7 md:px-9">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[2px] text-blue-100/60">
            Select a stage node to explore its focus
          </p>

          <div className="relative grid gap-4 md:grid-cols-3">
            {/* Connecting gold/blue line behind desktop nodes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-7 hidden h-0.5 bg-gradient-to-r from-[#D7B45A]/40 via-[#93B4FF]/40 to-[#D7B45A]/40 md:block"
            />

            {program.stages.map((stage, index) => {
              const selected = index === activeStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageIndex(index)}
                  className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "border-[#D7B45A] bg-[#0d2144] shadow-lg shadow-[#D7B45A]/15"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold transition ${
                        selected
                          ? "bg-[#D7B45A] text-[#102B50] shadow-[0_0_18px_rgba(215,180,90,0.65)]"
                          : "border border-white/20 bg-[#071327] text-blue-100 group-hover:border-[#D7B45A]/60"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        selected ? "bg-[#D7B45A]" : "bg-blue-300/30"
                      }`}
                    />
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-white">
                    {stage.title}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Selected node detail card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 rounded-2xl border border-white/10 bg-[#040d1d] p-6"
            >
              <div className="font-mono-label flex items-center gap-2 text-xs font-semibold tracking-[2px] text-[#D7B45A]">
                <span>STAGE {activeStage.step}</span>
                <span>•</span>
                <span className="uppercase">{activeStage.title}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-blue-100/80">
                {activeStage.summary}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {activeStage.topics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-blue-50"
                  >
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-[#D7B45A]"
                    />
                    {topic}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Footer actions */}
          <div className="mt-7 flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-blue-100 transition hover:bg-white/10"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={() => onEnroll(program.title)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D7B45A] px-6 py-3 text-sm font-bold text-[#102B50] shadow-lg shadow-[#D7B45A]/25 transition hover:-translate-y-0.5 hover:bg-[#E9CD83]"
            >
              Enroll in {program.title}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ==================================================
   D. JOB BOARD
================================================== */
function JobBoard({ onCtaHover }: { onCtaHover: (active: boolean) => void }) {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [archivingId, setArchivingId] = useState<number | null>(null);
  const [archivedIds, setArchivedIds] = useState<Set<number>>(new Set());
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("All types");
  const [postOpen, setPostOpen] = useState(false);
  const [posting, setPosting] = useState(false);
  const [form, setForm] = useState<JobFormData>(emptyJobForm);

  // Load persisted jobs from the backend on mount, plus the user's
  // archived set so we can mark already-saved cards.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [{ jobs: remote }, archived] = await Promise.all([
          api.listJobs(),
          user ? api.listArchivedJobs() : Promise.resolve({ jobs: [] })
        ]);
        if (cancelled) return;
        setJobs(remote as JobListing[]);
        setArchivedIds(new Set(archived.jobs.map((j) => j.id)));
      } catch {
        // leave the board empty — the empty-state UI handles it
      } finally {
        if (!cancelled) setLoadingJobs(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      `${job.title} ${job.company} ${job.description}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());
    const matchesType = type === "All types" || job.type === type;
    return matchesSearch && matchesLocation && matchesType;
  });

  async function handlePost(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPosting(true);
    try {
      const { job } = await api.postJob(form);
      setJobs((previous) => [job as JobListing, ...previous]);
      setForm(emptyJobForm);
      setPostOpen(false);
    } catch (err) {
      // surface the error briefly via the post modal's amber notice
      console.error("[JobBoard] post failed:", err);
    } finally {
      setPosting(false);
    }
  }

  async function handleArchive(jobId: number) {
    if (!user) return;
    setArchivingId(jobId);
    try {
      await api.archiveJob(jobId);
      setArchivedIds((prev) => new Set(prev).add(jobId));
    } catch (err) {
      console.error("[JobBoard] archive failed:", err);
    } finally {
      setArchivingId(null);
    }
  }

  return (
    <section id="jobs" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* D1. heading + Post a Job button */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="YOUR NEXT OPPORTUNITY"
            title="Discover. Apply. Grow."
            text="Explore career opportunities, internships and professional openings across industries."
          />

          <button
            onClick={() => setPostOpen(true)}
            onMouseEnter={() => onCtaHover(true)}
            onMouseLeave={() => onCtaHover(false)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D7B45A] px-6 py-4 font-bold text-[#102B50] shadow-lg shadow-[#D7B45A]/25 transition hover:-translate-y-0.5 hover:bg-[#E9CD83]"
          >
            <Plus size={19} />
            Post a Job
          </button>
        </div>

        {/* D2. floating white box holding the filters and listings */}
        <FloatBox lift={false} className="mt-12 p-5 md:p-8">
          {/* SEARCH AND FILTERS */}
          <div className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-5 md:p-7">
            <div className="mb-5 flex items-center gap-2 font-bold text-[#102B50]">
              <Filter size={19} className="text-[#B28A36]" />
              Find Your Opportunity
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={19}
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Job title or company"
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none focus:border-[#B28A36]"
                />
              </div>

              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={19}
                />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City or location"
                  className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none focus:border-[#B28A36]"
                />
              </div>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm outline-none focus:border-[#B28A36]"
              >
                <option>All types</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Search available listings using the filters above.
              </span>
              <button
                onClick={() => {
                  setSearch("");
                  setLocation("");
                  setType("All types");
                }}
                className="text-sm font-semibold text-[#B28A36] hover:underline"
              >
                Clear filters
              </button>
            </div>
          </div>

          {/* JOB LISTINGS */}
          <div className="mt-10 flex items-center justify-between">
            <h3 className="text-xl font-bold text-[#102B50]">
              Available Opportunities
            </h3>
            <span className="text-sm text-slate-500">
              {filteredJobs.length} listing(s)
            </span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFD] px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#102B50] text-[#D7B45A]">
                <BriefcaseBusiness size={29} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#102B50]">
                {loadingJobs
                  ? "Loading job listings…"
                  : jobs.length === 0
                  ? "No active job listings yet"
                  : "No matching opportunities found"}
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500">
                {loadingJobs
                  ? "Pulling the latest opportunities from the Vyom Academy database."
                  : jobs.length === 0
                  ? "New opportunities will appear here when genuine job listings are added."
                  : "Try changing your search terms or clearing your filters."}
              </p>

              {!loadingJobs && jobs.length === 0 && (
                <button
                  onClick={() => setPostOpen(true)}
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-6 py-3 font-semibold text-white transition hover:bg-[#1C416E]"
                >
                  Post the First Opportunity
                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {filteredJobs.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B50] text-[#D7B45A]">
                        <Building2 size={23} />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#102B50]">
                          {job.title}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                      Live listing
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={15} /> {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BriefcaseBusiness size={15} /> {job.type}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={15} /> {job.experience}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {job.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <span className="text-xs font-medium text-amber-700">
                      Published on the Vyom Academy job board
                    </span>

                    <div className="flex items-center gap-3">
                      {job.applyUrl && (
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-sm font-bold text-[#102B50] hover:text-[#B28A36]"
                        >
                          Apply <ArrowRight size={17} />
                        </a>
                      )}

                      {user && (
                        <button
                          onClick={() => handleArchive(job.id)}
                          disabled={archivingId === job.id || archivedIds.has(job.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#102B50] transition hover:border-[#B28A36] hover:text-[#B28A36] disabled:cursor-default disabled:border-emerald-200 disabled:bg-emerald-50 disabled:text-emerald-700"
                          title={
                            archivedIds.has(job.id)
                              ? "Saved to your profile"
                              : "Save this job to your profile"
                          }
                        >
                          <Bookmark size={14} />
                          {archivedIds.has(job.id)
                            ? "Archived"
                            : archivingId === job.id
                            ? "Saving…"
                            : "Archive"}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </FloatBox>
      </div>

      {/* D3. POST JOB MODAL */}
      <AnimatePresence>
        {postOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#020814]/85 p-4 backdrop-blur-sm"
            onClick={() => setPostOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl md:p-9"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold tracking-[2px] text-[#B28A36]">
                    EMPLOYER CORNER
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#102B50]">
                    Post an Opportunity
                  </h3>
                </div>
                <button
                  onClick={() => setPostOpen(false)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                  aria-label="Close job form"
                >
                  <X size={22} />
                </button>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Add genuine opportunity details. Posted listings are saved
                and visible to everyone visiting the job board.
              </p>

              <form onSubmit={handlePost} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Job title *</label>
                    <input
                      required
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g. AI Engineer"
                      className={jobInputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Company name *</label>
                    <input
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Company name"
                      className={jobInputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Location *</label>
                    <input
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Dehradun / Remote"
                      className={jobInputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Employment type *</label>
                    <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className={`${jobInputCls} bg-white`}
                    >
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Internship</option>
                      <option>Contract</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Experience required *</label>
                  <input
                    required
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    placeholder="e.g. Fresher / 2 years"
                    className={jobInputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Job description *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe the role and responsibilities..."
                    className={`${jobInputCls} resize-y`}
                  />
                </div>

                <div>
                  <label className={labelCls}>Application URL</label>
                  <input
                    type="url"
                    value={form.applyUrl}
                    onChange={(e) => setForm({ ...form, applyUrl: e.target.value })}
                    placeholder="https://company.com/careers"
                    className={jobInputCls}
                  />
                </div>

                <div className="rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-900">
                  Posted listings are saved to the Vyom Academy database and
                  appear publicly on the job board. Please post only genuine
                  opportunities.
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setPostOpen(false)}
                    className="rounded-lg border border-slate-200 px-6 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={posting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B50] px-6 py-3 font-semibold text-white transition hover:bg-[#1C416E] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send size={17} /> {posting ? "Publishing…" : "Publish Listing"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==================================================
   E. STUDENT FEEDBACK SYSTEM
================================================== */
function FeedbackSection() {
  const [reviews, setReviews] = useState<FeedbackReview[]>([]);
  const [form, setForm] = useState({
    name: "",
    course: "",
    rating: 5,
    message: "",
    consent: false
  });

  function handleFeedbackSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const review: FeedbackReview = {
      id: Date.now(),
      name: form.name.trim(),
      course: form.course,
      rating: form.rating,
      message: form.message.trim(),
      date: new Date().toLocaleDateString("en-IN")
    };
    setReviews((previous) => [review, ...previous]);
    setForm({
      name: "",
      course: "",
      rating: 5,
      message: "",
      consent: false
    });
  }
    function handleDeleteReview(id: number) {
    setReviews((previous) => previous.filter((r) => r.id !== id));
  }

  return (
    <section id="feedback" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* E1. heading */}
        <div className="mx-auto max-w-3xl text-center">
          <MessageSquare
            className="mx-auto mb-5 text-[#D7B45A]"
            size={36}
          />
          <span className="text-xs font-bold tracking-[3px] text-[#D7B45A]">
            YOUR VOICE MATTERS
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white md:text-5xl">
            Real Experiences. Honest Feedback.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100/75">
            Your experience helps us improve. Share your thoughts about
            your learning journey at Vyom Academy.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          {/* E2. FEEDBACK FORM (floating white box) */}
          <FloatBox lift={false} className="p-7 md:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B50] text-[#D7B45A]">
                <MessageSquare size={23} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#102B50]">
                  Share Your Feedback
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Tell us about your learning experience
                </p>
              </div>
            </div>

            <form onSubmit={handleFeedbackSubmit} className="mt-8 space-y-6">
              <div>
                <label className={labelCls}>Your Name *</label>
                <input
                  required
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className={feedbackInputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Course / Program *</label>
                <select
                  required
                  value={form.course}
                  onChange={(e) => setForm({ ...form, course: e.target.value })}
                  className={`${feedbackInputCls} bg-white`}
                >
                  <option value="">Select your program</option>
                  <option>Artificial Intelligence</option>
                  <option>Generative AI</option>
                  <option>Machine Learning</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-[#102B50]">
                  Rate Your Experience *
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Rate ${star} out of 5`}
                      aria-pressed={form.rating === star}
                      onClick={() => setForm({ ...form, rating: star })}
                      className="rounded-md p-1 transition hover:scale-110"
                    >
                      <Star
                        size={31}
                        fill={star <= form.rating ? "#D7B45A" : "transparent"}
                        color={star <= form.rating ? "#B28A36" : "#CBD5E1"}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-[#102B50]">
                    {form.rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label className={labelCls}>Your Feedback *</label>
                <textarea
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what you liked and what we could improve..."
                  className={`${feedbackInputCls} resize-y leading-6`}
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {form.message.length}/1000 characters
                </p>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#F4F7FC] p-4">
                <input
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-1 h-4 w-4 accent-[#102B50]"
                />
                <span className="text-xs leading-6 text-slate-600">
                  I agree that my submitted feedback may be displayed
                  with my name and selected course after review.
                </span>
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#102B50] px-6 py-4 font-bold text-white shadow-lg transition hover:bg-[#1C416E]"
              >
                Submit Feedback
                <ArrowRight size={18} />
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Your feedback will be treated as a submission for review,
                not automatically as a verified testimonial.
              </p>
            </form>
          </FloatBox>

          {/* E3. FEEDBACK DISPLAY */}
          <div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Learner Feedback
                </h3>
                <p className="mt-1 text-sm text-blue-100/70">
                  Experiences submitted by learners
                </p>
              </div>

              <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600">
                {reviews.length} submission(s)
              </span>
            </div>

            {reviews.length === 0 ? (
              <FloatBox lift={false} className="mt-6 px-6 py-16 text-center">
                <Quote
                  size={38}
                  className="mx-auto mb-5 text-[#B28A36]"
                />
                <h4 className="text-lg font-bold text-[#102B50]">
                  Your feedback belongs here
                </h4>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-500">
                  We don't display invented reviews. Learner submissions
                  will appear here after they are provided and reviewed.
                </p>
              </FloatBox>
            ) : (
              <div className="mt-6 space-y-5">
                <AnimatePresence>
                  {reviews.map((review) => (
                    <motion.article
                      key={review.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="float-box p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h4 className="font-bold text-[#102B50]">
                            {review.name}
                          </h4>
                          <p className="mt-1 text-xs text-slate-500">
                            {review.course}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-800">
    Pending moderation
  </span>
                          <button
                            onClick={() => handleDeleteReview(review.id)}
                            aria-label="Delete this feedback"
                            title="Delete this feedback"
                            className="rounded-full p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            fill={star <= review.rating ? "#D7B45A" : "transparent"}
                            color={star <= review.rating ? "#B28A36" : "#CBD5E1"}
                          />
                        ))}
                        <span className="ml-2 text-xs text-slate-500">
                          {review.date}
                        </span>
                      </div>

                      <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                        {review.message}
                      </p>

                      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-amber-800">
                        <ShieldCheck size={15} />
                        Submitted locally · not independently verified
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            )}

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E8D6A5] bg-[#FFF9E9] p-4">
              <ShieldCheck
                className="mt-0.5 shrink-0 text-[#B28A36]"
                size={20}
              />
              <p className="text-xs leading-6 text-slate-600">
                Submissions require review before they can be approved
                as public testimonials. Ratings shown here are individual
                submissions, not an overall academy rating.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================
   F. STUDENT AND TRAINER AUTHENTICATION UI
================================================== */
function AuthModal({
  role,
  onClose,
  initialMode = "signin",
  initialInterest = ""
}: {
  role: "Student" | "Trainer";
  onClose: () => void;
  initialMode?: "signin" | "register";
  initialInterest?: string;
}) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"signin" | "register">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [statusKind, setStatusKind] = useState<"info" | "error" | "success">("info");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    interest: initialInterest,
    terms: false
  });

  const isStudent = role === "Student";
  const isRegister = mode === "register";
  const roleDescription = isStudent
    ? "Your learning journey starts here. Access courses, discover new skills and work towards your goals."
    : "Share your expertise, connect with learners and contribute to the next generation of technology professionals.";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");
    setStatusKind("info");

    if (isRegister && form.password !== form.confirmPassword) {
      setStatus("Your passwords do not match. Please check and try again.");
      setStatusKind("error");
      return;
    }

    if (isRegister && !form.terms) {
      setStatus("Please accept the terms to continue.");
      setStatusKind("error");
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          role,
          interest: form.interest
        });
        // If the student picked one of the real courses as their
        // interest, auto-enroll them so it shows up in their profile.
        const realCourses = [
          "Artificial Intelligence",
          "Generative AI",
          "Machine Learning"
        ];
        if (isStudent && realCourses.includes(form.interest)) {
          try {
            await api.enroll(form.interest);
          } catch {
            /* enrollment is best-effort; don't block sign-up on it */
          }
        }
        setStatusKind("success");
        setStatus(
          isStudent && realCourses.includes(form.interest)
            ? `Welcome aboard! You've been enrolled in ${form.interest}. Opening your profile…`
            : "Account created successfully! Opening your profile…"
        );
      } else {
        await login(form.email, form.password);
        setStatusKind("success");
        setStatus("Signed in! Opening your profile…");
      }
      // Give the user a beat to read the success message, then close.
      setTimeout(() => onClose(), 700);
    } catch (err) {
      setStatusKind("error");
      setStatus(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function changeMode(nextMode: "signin" | "register") {
    setMode(nextMode);
    setStatus("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto bg-[#020814]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/90 p-2 text-slate-600 shadow-sm transition hover:bg-slate-100"
          aria-label="Close portal"
        >
          <X size={21} />
        </button>

        <div className="grid md:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT BRAND PANEL */}
          <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#09182E] p-10 text-white md:flex">
            <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full border border-[#D7B45A]/20" />
            <div className="absolute bottom-20 right-8 h-40 w-40 rounded-full bg-[#D7B45A]/10 blur-3xl" />

            <div className="relative">
              <img
                src={logoSrc}
                alt="Vyom Academy logo"
                className="h-24 w-24 rounded-2xl bg-white p-2 object-contain"
              />
              <h2 className="mt-7 text-2xl font-extrabold tracking-wide">
                VYOM ACADEMY
              </h2>
              <p className="mt-2 text-[10px] font-bold tracking-[3px] text-[#D7B45A]">
                LEARN • INNOVATE • EXCEL
              </p>
            </div>

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D7B45A]/30 bg-[#D7B45A]/10 px-4 py-2 text-xs font-semibold text-[#E8CA7A]">
                {isStudent ? (
                  <GraduationCap size={15} />
                ) : (
                  <Users size={15} />
                )}
                {isStudent ? "STUDENT PORTAL" : "TRAINER PORTAL"}
              </span>

              <h3 className="mt-6 text-3xl font-extrabold leading-tight">
                {isStudent
                  ? "Learn without limits. Grow with confidence."
                  : "Teach what you know. Inspire what comes next."}
              </h3>

              <p className="mt-5 text-sm leading-7 text-blue-100/70">
                {roleDescription}
              </p>

              <div className="mt-9 space-y-4">
                {(isStudent
                  ? [
                      "Explore learning opportunities",
                      "Build practical AI skills",
                      "Work towards career goals"
                    ]
                  : [
                      "Share knowledge and experience",
                      "Connect with learners",
                      "Contribute to future-ready education"
                    ]
                ).map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-blue-50"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-[#D7B45A]"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p className="relative text-xs text-blue-100/50">
              © {new Date().getFullYear()} Vyom Academy
            </p>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="px-6 py-10 sm:px-10 md:px-12 md:py-14">
            <div className="mb-8 flex items-center gap-3 md:hidden">
              <img
                src={logoSrc}
                alt="Vyom Academy logo"
                className="h-14 w-14 object-contain"
              />
              <div>
                <h2 className="font-extrabold tracking-wide text-[#102B50]">
                  VYOM ACADEMY
                </h2>
                <p className="text-[9px] font-bold tracking-[2px] text-[#B28A36]">
                  LEARN • INNOVATE • EXCEL
                </p>
              </div>
            </div>

            <div className="mb-7">
              <span className="text-xs font-bold tracking-[3px] text-[#B28A36]">
                {isStudent ? "STUDENT ACCESS" : "TRAINER ACCESS"}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#102B50]">
                {isRegister ? "Create your account" : "Welcome back"}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {isRegister
                  ? `Create your ${role.toLowerCase()} account to get started with Vyom Academy.`
                  : `Sign in to continue to the Vyom Academy ${role.toLowerCase()} portal.`}
              </p>
            </div>

            {/* Sliding layoutId tab pill */}
            <div className="mb-8 grid grid-cols-2 rounded-xl bg-[#F1F4F9] p-1">
              <button
                type="button"
                onClick={() => changeMode("signin")}
                className={`relative rounded-lg py-3 text-sm font-semibold transition ${
                  !isRegister
                    ? "text-[#102B50]"
                    : "text-slate-500 hover:text-[#102B50]"
                }`}
              >
                {!isRegister && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10">Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => changeMode("register")}
                className={`relative rounded-lg py-3 text-sm font-semibold transition ${
                  isRegister
                    ? "text-[#102B50]"
                    : "text-slate-500 hover:text-[#102B50]"
                }`}
              >
                {isRegister && (
                  <motion.span
                    layoutId="auth-mode-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  />
                )}
                <span className="relative z-10">Create Account</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isRegister && (
                <div>
                  <label className={labelCls}>Full Name *</label>
                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Enter your full name"
                      className={`${authInputCls} pr-4`}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className={labelCls}>Email Address *</label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className={`${authInputCls} pr-4`}
                  />
                </div>
              </div>

              {isRegister && (
                <div>
                  <label className={labelCls}>
                    {isStudent ? "Course Interest *" : "Area of Expertise *"}
                  </label>
                  <select
                    required
                    value={form.interest}
                    onChange={(e) =>
                      setForm({ ...form, interest: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#B28A36]"
                  >
                    <option value="">
                      {isStudent
                        ? "Select your course interest"
                        : "Select your expertise"}
                    </option>
                    <option>Artificial Intelligence</option>
                    <option>Generative AI</option>
                    <option>Machine Learning</option>
                    <option>Data Science</option>
                    <option>Python Programming</option>
                    <option>Other</option>
                    {isStudent && <option>Not decided yet</option>}
                  </select>
                </div>
              )}

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="block text-sm font-semibold text-[#102B50]">
                    Password *
                  </label>
                  {!isRegister && (
                    <button
                      type="button"
                      onClick={() =>
                        setStatus(
                          "Password recovery will be available after the authentication service is connected."
                        )
                      }
                      className="text-xs font-semibold text-[#B28A36] hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    autoComplete={
                      isRegister ? "new-password" : "current-password"
                    }
                    minLength={8}
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    placeholder="At least 8 characters"
                    className={`${authInputCls} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#102B50]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <div>
                  <label className={labelCls}>Confirm Password *</label>
                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      required
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={8}
                      value={form.confirmPassword}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          confirmPassword: e.target.value
                        })
                      }
                      placeholder="Re-enter your password"
                      className={`${authInputCls} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#102B50]"
                    >
                      {showConfirmPassword
                        ? <EyeOff size={19} />
                        : <Eye size={19} />}
                    </button>
                  </div>
                </div>
              )}

              {isRegister && (
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#F4F7FC] p-4">
                  <input
                    type="checkbox"
                    required
                    checked={form.terms}
                    onChange={(e) =>
                      setForm({ ...form, terms: e.target.checked })
                    }
                    className="mt-1 h-4 w-4 accent-[#102B50]"
                  />
                  <span className="text-xs leading-6 text-slate-600">
                    I agree to the Terms of Service and Privacy Policy.
                  </span>
                </label>
              )}

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={
                    "rounded-xl border p-4 text-xs leading-6 " +
                    (statusKind === "error"
                      ? "border-red-300 bg-red-50 text-red-800"
                      : statusKind === "success"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : "border-[#E8D6A5] bg-[#FFF9E9] text-amber-900")
                  }
                >
                  {status}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#102B50] px-6 py-4 font-bold text-white shadow-lg shadow-blue-950/10 transition hover:bg-[#1C416E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Please wait…"
                  : isRegister
                  ? "Create Account"
                  : "Sign In"}
                {!submitting && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500">
              {isRegister
                ? "Already have an account?"
                : "New to Vyom Academy?"}
              <button
                onClick={() => changeMode(isRegister ? "signin" : "register")}
                className="ml-2 font-bold text-[#B28A36] hover:underline"
              >
                {isRegister ? "Sign In" : "Create Account"}
              </button>
            </p>

            <div className="mt-7 flex items-start gap-2 border-t border-slate-100 pt-5 text-xs leading-6 text-slate-400">
              <ShieldCheck size={17} className="mt-0.5 shrink-0" />
              <p>
                Your password is hashed before storage. We never see or store
                it in plain text.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
/* C8. REQUEST A COUNSELLOR CALL
   Sits right under the hero. Saves to POST /api/callbacks (table
   callback_requests) so the counsellor can see and ring the student back. */
const callTimeSlots = [
  "Morning (9 AM - 12 PM)",
  "Afternoon (12 PM - 4 PM)",
  "Evening (4 PM - 8 PM)"
];

function CallbackSection({ onSuccess }: { onSuccess: () => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    program: "",
    preferredTime: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  // Pre-fill name / email once the logged-in user is known
  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        name: f.name || user.name,
        email: f.email || user.email
      }));
    }
  }, [user]);

  const set = (key: keyof typeof form) => (
    e: { target: { value: string } }
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.requestCallback(form);
      setDone(true);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your request.");
    } finally {
      setSubmitting(false);
    }
  }

  const perks = [
    "Personalised guidance on the right AI pathway",
    "Clear answers on programs, duration and careers",
    "Free, no-obligation 1-to-1 call"
  ];

  return (
    <section id="counselling" className="px-6 py-12 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        {/* left: pitch */}
        <div>
          <span className="font-mono-label inline-flex items-center gap-2 text-xs font-semibold tracking-[3px] text-[#D7B45A]">
            <PhoneCall size={14} /> FREE COUNSELLING
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold leading-tight md:text-5xl">
            Not sure where to start?{" "}
            <span className="gold-shimmer">Talk to us.</span>
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-blue-100/75">
            Share your details and a Vyom Academy counsellor will call you back
            to help you choose the program that fits your goals.
          </p>
          <ul className="mt-7 space-y-3">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm text-blue-50/90">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#D7B45A]" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* right: form card */}
        <FloatBox lift={false} className="px-6 py-8 sm:px-8">
          {done ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D7B45A]/15 text-[#B28A36]">
                <CheckCircle2 size={30} />
              </div>
              <h3 className="font-display mt-5 text-2xl font-bold text-[#102B50]">
                Thank you, {form.name.split(" ")[0]}!
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Your request is with our counsellor. Expect a call on{" "}
                <strong>{form.phone}</strong> soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setForm((f) => ({ ...f, program: "", preferredTime: "", message: "" }));
                }}
                className="mt-6 text-sm font-semibold text-[#B28A36] hover:underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <h3 className="font-display text-xl font-bold text-[#102B50]">
                  Request a call back
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  We only use these details to contact you about Vyom Academy.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="cb-name">Full name *</label>
                  <input
                    id="cb-name"
                    required
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    className={jobInputCls}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="cb-phone">Phone number *</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="cb-phone"
                      required
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder="+91 98765 43210"
                      className={jobInputCls + " pl-10"}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={labelCls} htmlFor="cb-email">Email (optional)</label>
                <input
                  id="cb-email"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className={jobInputCls}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="cb-program">Interested in</label>
                  <select
                    id="cb-program"
                    value={form.program}
                    onChange={set("program")}
                    className={jobInputCls + " bg-white"}
                  >
                    <option value="">Not sure yet</option>
                    {programs.map((p) => (
                      <option key={p.title} value={p.title}>{p.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="cb-time">Best time to call</label>
                  <select
                    id="cb-time"
                    value={form.preferredTime}
                    onChange={set("preferredTime")}
                    className={jobInputCls + " bg-white"}
                  >
                    <option value="">Any time</option>
                    {callTimeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelCls} htmlFor="cb-msg">What would you like to know?</label>
                <textarea
                  id="cb-msg"
                  rows={3}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Tell us about your background or goals (optional)"
                  className={jobInputCls + " resize-none"}
                />
              </div>

              {error && (
                <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D7B45A] px-6 py-3.5 font-bold text-[#09182E] shadow-lg shadow-[#D7B45A]/25 transition hover:-translate-y-0.5 hover:bg-[#E9CD83] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending...</>
                ) : (
                  <>Request a Call <ArrowRight size={18} /></>
                )}
              </button>
            </form>
          )}
        </FloatBox>
      </div>
    </section>
  );
}

/* ==================================================
   G. MAIN WEBSITE  (page order is at the bottom of this function)
================================================== */
export default function App() {
  const { user, logout } = useAuth();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeLogin, setActiveLogin] = useState<"" | "Student" | "Trainer">("");
  const [authMode, setAuthMode] = useState<"signin" | "register">("signin");
  const [authInterest, setAuthInterest] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [selectedAudience, setSelectedAudience] = useState<number | null>(null);
  const [selectedPathway, setSelectedPathway] = useState<ProgramItem | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [ctaBoost, setCtaBoost] = useState(false);
  const [toast, setToast] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  // "Which Pathway Fits Me?" mini-tool state
  const [matcherBackground, setMatcherBackground] = useState<
    "" | "beginner" | "coder" | "professional"
  >("");
  const [matcherGoal, setMatcherGoal] = useState<
    "" | "foundations" | "genai" | "ml"
  >("");

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  const matchedPathwayTitle =
    matcherGoal === "genai"
      ? "Generative AI"
      : matcherGoal === "ml"
      ? "Machine Learning"
      : matcherGoal === "foundations"
      ? "Artificial Intelligence"
      : matcherBackground === "coder"
      ? "Machine Learning"
      : matcherBackground === "professional"
      ? "Generative AI"
      : matcherBackground === "beginner"
      ? "Artificial Intelligence"
      : "";

  const matchedProgram = programs.find((p) => p.title === matchedPathwayTitle) ?? null;

  function openAuth(
    role: "Student" | "Trainer",
    mode: "signin" | "register" = "signin",
    interest = ""
  ) {
    setAuthInterest(interest);
    setAuthMode(mode);
    setActiveLogin(role);
  }

  function showToast(kind: "success" | "error", text: string) {
    setToast({ kind, text });
  }

  // Auto-dismiss toast after 4s
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // When the user navigates here from /profile via a /#programs style
  // link, react-router updates the hash but doesn't scroll. Honor it.
  useEffect(() => {
    const scrollIfHash = () => {
      const id = window.location.hash.replace("#", "");
      if (id && id !== "/" && id !== "profile") {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
    // defer so the route has time to mount the section
    const t = setTimeout(scrollIfHash, 80);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Enroll handler: if logged in, persist the enrollment to the backend
  // and toast the result; otherwise open the auth modal as before.
  async function handleEnroll(courseTitle: string) {
    setSelectedPathway(null);
    if (user) {
      try {
        await api.enroll(courseTitle);
        showToast(
          "success",
          `You're enrolled in ${courseTitle}. View it in your profile.`
        );
      } catch (err) {
        showToast(
          "error",
          err instanceof Error ? err.message : "Could not enroll. Please try again."
        );
      }
    } else {
      openAuth("Student", "register", courseTitle);
    }
  }

  function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function handleChipClick(target: "programs" | "jobs" | "trainer") {
    if (target === "trainer") {
      openAuth("Trainer");
    } else {
      scrollToId(target);
    }
  }

  function handleAudienceAction(action: "student" | "programs" | "trainer") {
    if (action === "student") {
      openAuth("Student", "register");
    } else if (action === "trainer") {
      openAuth("Trainer");
    } else {
      scrollToId("programs");
    }
  }

  // Track scroll depth for sticky glass header & active nav section underline
  useEffect(() => {
    const sectionIds = ["home", "programs", "jobs", "about", "feedback"];
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 180) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`min-h-screen overflow-x-clip text-slate-900 ${
        motionPaused ? "motion-paused" : ""
      }`}
    >
      {/* G1. site-wide animated background + cursor ring + right-edge constellation rail */}
      <SiteBackground paused={motionPaused} boostActive={ctaBoost} />
      <CursorGlow paused={motionPaused} />
      <ConstellationRail activeSection={activeSection} items={navItems} />

      {/* G2. NAVIGATION (sticky, compact, darker glass when scrolled + scroll progress line) */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: HERO_EASE }}
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-[#030916]/75 shadow-lg shadow-black/40 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 md:px-8 ${
            scrolled ? "py-1.5" : "py-2.5"
          }`}
        >
          {/* G2a. logo + name */}
          <a
            href="#home"
            onClick={() => setMobileMenu(false)}
            className="flex items-center gap-2.5"
          >
            <img
              src={logoLightSrc}
              alt="Vyom Academy logo"
              className="logo-glow-sm h-10 w-10 object-contain"
            />
            <div>
              <h1 className="flex flex-wrap items-baseline gap-x-2 text-base font-extrabold tracking-wide text-white sm:text-lg">
                VYOM ACADEMY
                <span className="hidden text-[11px] font-semibold tracking-normal text-blue-100/60 sm:inline">
                  | By DN Marketing
                </span>
              </h1>
              <p className="text-[8px] font-bold tracking-[2px] text-[#D7B45A]">
                LEARN • INNOVATE • EXCEL
              </p>
            </div>
          </a>

          {/* G2b. links (desktop) with sliding layoutId underline */}
          <div className="hidden items-center gap-6 xl:flex">
            {navItems.map(([label, link]) => {
              const isActive = activeSection === link;
              return (
                <a
                  key={label}
                  href={link}
                  className={`group relative py-1 text-[13px] font-medium transition ${
                    isActive
                      ? "text-[#E9CD83]"
                      : "text-blue-50/85 hover:text-[#E9CD83]"
                  }`}
                >
                  {label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-linear-to-r from-[#D7B45A] to-[#F28C28]"
                    />
                  ) : (
                    <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-linear-to-r from-[#D7B45A] to-[#F28C28] transition-all duration-300 group-hover:w-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* G2c. buttons (desktop) — when signed in, show Profile + Sign Out
              instead of the login buttons. Visual layout is unchanged. */}
          <div className="hidden items-center gap-1.5 xl:flex">
            {user ? (
              <>
                                <Link
                  to="/profile"
                  title="Open my profile"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-white/25 py-1.5 pl-2 pr-3.5 text-white transition hover:border-[#D7B45A] hover:bg-white/10"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#D7B45A] to-[#F28C28] text-sm font-extrabold text-[#09182E]">
                    {user.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="max-w-[140px] truncate text-[13px] font-bold">
                      {user.name}
                    </span>
                    <span className="font-mono-label text-[9px] font-semibold tracking-[2px] text-[#D7B45A]">
                      {user.role.toUpperCase()}
                    </span>
                  </span>
                </Link>
                <Link
                  to="/profile"
                  className="rounded-lg bg-[#D7B45A] px-4 py-2 text-[13px] font-bold text-[#09182E] shadow-lg shadow-[#D7B45A]/25 transition hover:-translate-y-0.5 hover:bg-[#E9CD83]"
                >
                  My Profile
                </Link>
                <button
                  onClick={() => logout()}
                  className="rounded-lg px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-white/10"
                  title="Sign out"
                >
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <>
                              <Link
                  to="/counsellor"
                  className="hidden rounded-lg px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-white/10 2xl:inline-block"
                >
                  Counsellor Login
                </Link>

                                    <Link
                      to="/counsellor"
                      onClick={() => setMobileMenu(false)}
                      className="rounded-lg border border-white/30 px-4 py-2.5 text-center text-sm font-semibold text-white"
                    >
                      Counsellor Login
                    </Link>
                <button
                  onClick={() => openAuth("Trainer")}
                  className="rounded-lg px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-white/10"
                >
                  Trainer Login
                </button>
                <button
                  onClick={() => openAuth("Student")}
                  className="rounded-lg border border-white/25 px-3.5 py-2 text-[13px] font-semibold text-white transition hover:border-[#D7B45A] hover:bg-white/10"
                >
                  Student Login
                </button>
                <button
                  onClick={() => openAuth("Student", "register")}
                  className="rounded-lg bg-[#D7B45A] px-4 py-2 text-[13px] font-bold text-[#09182E] shadow-lg shadow-[#D7B45A]/25 transition hover:-translate-y-0.5 hover:bg-[#E9CD83]"
                >
                  Enroll Now
                </button>
              </>
            )}
          </div>

          {/* G2d. menu button (phone / tablet) */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg border border-white/25 p-1.5 text-white xl:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Gold scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-linear-to-r from-[#D7B45A] via-[#FFE7A8] to-[#F28C28]"
        />

        {/* G2e. MOBILE NAVIGATION */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 bg-[#030916]/95 backdrop-blur-xl xl:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {navItems.map(([label, link]) => (
                  <a
                    key={label}
                    href={link}
                    onClick={() => setMobileMenu(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-blue-50 hover:bg-white/10"
                  >
                    {label}
                  </a>
                ))}
                {user ? (
                  <>
                                      <p className="mt-3 text-center text-sm font-semibold text-white">
                      Signed in as{" "}
                      <span className="text-[#E9CD83]">{user.name}</span>{" "}
                      <span className="font-mono-label text-[10px] tracking-[2px] text-[#D7B45A]">
                        ({user.role.toUpperCase()})
                      </span>
                    </p>
                    <Link
                      to="/profile"
                      onClick={() => setMobileMenu(false)}
                      className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D7B45A] px-4 py-2.5 text-sm font-bold text-[#09182E]"
                    >
                      <UserRound size={16} /> My Profile
                    </Link>
                    <button
                      onClick={() => {
                        setMobileMenu(false);
                        logout();
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <LogOut size={16} /> Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setMobileMenu(false);
                        openAuth("Student", "register");
                      }}
                      className="mt-3 rounded-lg bg-[#D7B45A] px-4 py-2.5 text-sm font-bold text-[#09182E]"
                    >
                      Enroll Now
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenu(false);
                        openAuth("Trainer");
                      }}
                      className="rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Trainer Login
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenu(false);
                        openAuth("Student");
                      }}
                      className="rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Student Login
                    </button>
                  </>
                )}
                <p className="pt-3 text-center text-xs font-medium text-blue-100/50">
                  Vyom Academy | By DN Marketing
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* G3. HERO (transparent: the darker site-wide background shows through) */}
      <section
        id="home"
        className="relative isolate overflow-hidden text-white"
      >
        {/* Hero-only decoration: grid and rings with subtle entrance */}
        <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: HERO_EASE }}
          className="pointer-events-none absolute -right-48 -top-48 -z-10 h-[600px] w-[600px] rounded-full border border-white/[0.07]"
        />
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.12, ease: HERO_EASE }}
          className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[380px] w-[380px] rounded-full border border-[#D7B45A]/20"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-16 pt-6 md:grid-cols-2 md:px-8 md:pb-24 md:pt-8">
          {/* G3a. Staggered Left Content */}
          <motion.div
            variants={heroContainerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={heroFadeUpVariants}
              className="font-mono-label mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#D7B45A]/30 bg-[#D7B45A]/10 px-4 py-2 text-[12px] font-semibold tracking-wider text-[#E8CA7A]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D7B45A] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D7B45A]" />
              </span>
              <Sparkles size={15} />
              EDUCATION FOR THE FUTURE
            </motion.div>

            {/* Headline */}
            <h2 className="font-display font-bold leading-[1.12] tracking-tight">
              <motion.span
                variants={heroFadeUpVariants}
                className="block text-[clamp(2.5rem,5.2vw,4.25rem)]"
              >
                Learn Today.
              </motion.span>
              <motion.span
                variants={heroFadeUpVariants}
                className="gold-shimmer mt-2 block whitespace-normal pb-2 text-[clamp(2.5rem,5.2vw,4.25rem)] sm:whitespace-nowrap"
              >
                Lead Tomorrow.
              </motion.span>
            </h2>

            {/* Intro copy */}
            <motion.p
              variants={heroFadeUpVariants}
              className="mt-6 max-w-xl text-base leading-8 text-blue-100/85 md:text-lg"
            >
              Discover the power of Artificial Intelligence. Build
              practical, industry-relevant skills in AI, Generative AI
              and Machine Learning, learn from experts, and prepare
              yourself for the opportunities of tomorrow.
            </motion.p>

            {/* Call to action buttons */}
            <motion.div
              variants={heroFadeUpVariants}
              className="mt-9 flex flex-wrap gap-4"
            >
              <motion.a
                href="#programs"
                onMouseEnter={() => setCtaBoost(true)}
                onMouseLeave={() => setCtaBoost(false)}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center gap-3 rounded-lg bg-[#D7B45A] px-7 py-4 font-bold text-[#09182E] shadow-lg shadow-[#D7B45A]/25 transition duration-300 hover:bg-[#E9CD83] hover:shadow-xl hover:shadow-[#D7B45A]/40"
              >
                Start Learning
                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </motion.a>
              <motion.a
                href="#jobs"
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="rounded-lg border border-white/25 px-7 py-4 font-semibold text-white transition duration-300 hover:border-[#D7B45A]/60 hover:bg-white/10"
              >
                Explore Careers
              </motion.a>
            </motion.div>

            {/* Trust strip */}
            <motion.ul
              variants={heroTrustListVariants}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6"
            >
              {trustPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <motion.li
                    key={point.label}
                    variants={heroTrustItemVariants}
                    className="flex items-center gap-2 text-sm font-medium text-blue-50/90"
                  >
                    <Icon size={18} className="shrink-0 text-[#D7B45A]" />
                    {point.label}
                  </motion.li>
                );
              })}
            </motion.ul>

            {/* Quote */}
            <motion.div
              variants={heroFadeUpVariants}
              className="relative mt-8 pl-5"
            >
              <motion.span
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.6, delay: 0.65, ease: HERO_EASE }}
                className="absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-[#D7B45A]"
              />
              <p className="max-w-lg text-sm italic leading-7 text-blue-100/75">
                "The future belongs to those who learn, adapt, and build with intelligence."
              </p>
            </motion.div>
          </motion.div>

          {/* G3c. LOGO WITH GLOW + Rotating Orbital Rings + Interactive Floating Chips */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: HERO_EASE }}
            className="relative mx-auto w-full max-w-md"
          >
            <HeroOrbitalRings />
            <div className="animate-float relative">
              <TiltCard className="relative px-2 py-2 sm:px-6 sm:py-4">
                <div className="relative">
                  <div className="logo-glow" />
                  <div className="logo-glow-core" />
                  <img
                    src={logoLightSrc}
                    alt="Vyom Academy logo"
                    className="logo-glow-img animate-wiggle relative h-72 w-full cursor-pointer object-contain md:h-[380px]"
                  />
                </div>
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45, ease: HERO_EASE }}
                  className="relative mt-5 border-t border-white/15 pt-5 text-center"
                >
                  <h3 className="text-2xl font-extrabold tracking-wide text-white">
                    VYOM ACADEMY
                  </h3>
                  <p className="mt-2 text-xs font-bold tracking-[3px] text-[#D7B45A]">
                    LEARN • INNOVATE • EXCEL
                  </p>
                  <p className="mt-3 text-[11px] font-semibold tracking-wide text-blue-100/60">
                    By DN Marketing
                  </p>
                </motion.div>
              </TiltCard>
            </div>

            {/* Interactive floating chips */}
            {heroChips.map((chip, index) => {
              const Icon = chip.icon;
              return (
                <motion.div
                  key={chip.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.55 + index * 0.14,
                    ease: HERO_EASE
                  }}
                  className={`absolute z-10 ${chip.position}`}
                >
                  <div className={chip.float}>
                    <button
                      type="button"
                      onClick={() => handleChipClick(chip.target)}
                      title={chip.hint}
                      className="group flex items-center gap-2 rounded-full border border-white/15 bg-[#040d1e]/90 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur transition hover:-translate-y-0.5 hover:border-[#D7B45A]/70 hover:bg-[#081733]"
                    >
                      <Icon size={16} className="text-[#D7B45A]" />
                      <span>{chip.label}</span>
                      <ChevronRight
                        size={13}
                        className="text-blue-100/50 transition-transform group-hover:translate-x-0.5 group-hover:text-[#D7B45A]"
                      />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* SCROLL CUE */}
        <motion.a
          href="#explore"
          aria-label="Scroll to explore"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.75, ease: HERO_EASE }}
          className="absolute inset-x-0 bottom-6 hidden justify-center md:flex"
        >
          <span className="font-mono-label animate-nudge flex flex-col items-center gap-1 text-[10px] font-semibold tracking-[3px] text-blue-100/60 transition hover:text-[#D7B45A]">
            SCROLL TO EXPLORE
            <ChevronDown size={20} />
          </span>
        </motion.a>
      </section>

            {/* G3d. REQUEST A CALL FROM THE COUNSELLOR (saved to backend) */}
      <CallbackSection
        onSuccess={() =>
          showToast("success", "Request received! Our counsellor will call you soon.")
        }
      />

      {/* G4. AUDIENCE (interactive floating white box) */}
      <section id="explore" className="px-6 py-10">
        <FloatBox className="mx-auto max-w-6xl px-6 py-8">
          <div className="grid gap-5 text-center sm:grid-cols-3">
            {audienceTracks.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedAudience === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() =>
                    setSelectedAudience(isSelected ? null : idx)
                  }
                  className={`flex items-center justify-center gap-3 rounded-xl px-4 py-3 transition ${
                    isSelected
                      ? "bg-[#F4F7FC] ring-1 ring-[#D7B45A]/60"
                      : "hover:bg-[#F8FAFD]"
                  }`}
                >
                  <Icon className="text-[#B28A36]" size={24} />
                  <span className="font-semibold text-[#102B50]">
                    {item.title}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-transform duration-200 ${
                      isSelected ? "rotate-180 text-[#B28A36]" : ""
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {selectedAudience !== null && (
              <motion.div
                key={audienceTracks[selectedAudience].title}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-5 text-center sm:flex-row sm:text-left">
                  <p className="max-w-2xl text-sm leading-6 text-slate-600">
                    {audienceTracks[selectedAudience].summary}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleAudienceAction(
                        audienceTracks[selectedAudience].action
                      )
                    }
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#102B50] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1C416E]"
                  >
                    {audienceTracks[selectedAudience].ctaLabel}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </FloatBox>
      </section>

      {/* G5. INTRODUCTION (architectural floating white box) */}
      <section className="px-6 py-16">
        <FloatBox lift={false} className="float-box-architectural mx-auto max-w-4xl px-6 py-14 text-center md:px-16">
          <span className="font-mono-label text-xs font-semibold tracking-[3px] text-[#B28A36]">
            WELCOME TO VYOM
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-[#102B50] md:text-5xl">
            Education Beyond Boundaries
          </h2>
          <p className="mt-6 leading-8 text-slate-500">
            We envision a learning environment where students,
            working professionals and curious minds can explore
            emerging technologies and develop skills for a changing world.
          </p>
        </FloatBox>
      </section>

      {/* G6. PROGRAMS (three floating white cards + pathway finder + concept visualizer) */}
      <section id="programs" className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="font-mono-label text-xs font-semibold tracking-[3px] text-[#D7B45A]">
                WHAT YOU CAN LEARN
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold text-white md:text-4xl">
                Explore Learning Pathways
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPathway(programs[0])}
              className="flex items-center gap-2 font-semibold text-white transition hover:text-[#D7B45A]"
            >
              Explore all <ArrowRight size={17} />
            </button>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {programs.map((program, index) => {
              const isRecommended = matchedPathwayTitle === program.title;
              return (
                <FloatBox
                  key={program.title}
                  delay={index * 0.12}
                  className={`group relative p-8 ${
                    isRecommended
                      ? "ring-2 ring-[#D7B45A] shadow-[0_25px_70px_rgba(215,180,90,0.35)]"
                      : ""
                  }`}
                >
                  {isRecommended && (
                    <span className="font-mono-label absolute right-6 top-6 rounded-full bg-[#FFF9E9] px-3 py-1 text-[10px] font-semibold text-[#B28A36] ring-1 ring-[#E8D6A5]">
                      Recommended Match
                    </span>
                  )}
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#102B50] text-[#D7B45A] transition-transform duration-300 group-hover:scale-105">
                    <PathwayEmblem title={program.title} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#102B50]">
                    {program.title}
                  </h3>
                  <p className="mt-4 min-h-20 text-sm leading-7 text-slate-500">
                    {program.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPathway(program)}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#B28A36] transition hover:text-[#FF7A1A]"
                  >
                    Learn More
                    <ChevronRight size={17} />
                  </button>
                </FloatBox>
              );
            })}
          </div>

          {/* Interactive "Which Pathway Fits Me?" mini-tool */}
          <FloatBox lift={false} className="mt-10 p-6 md:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="font-mono-label flex items-center gap-2 text-xs font-semibold tracking-[2.5px] text-[#B28A36]">
                  <Compass size={16} />
                  PATHWAY FINDER
                </div>
                <h3 className="font-display mt-2 text-xl font-bold text-[#102B50]">
                  Not sure where to start? Find your pathway.
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Pick your background and learning goal to highlight the matching pathway above.
                </p>
              </div>

              {(matcherBackground || matcherGoal) && (
                <button
                  type="button"
                  onClick={() => {
                    setMatcherBackground("");
                    setMatcherGoal("");
                  }}
                  className="self-start text-xs font-semibold text-[#B28A36] hover:underline lg:self-center"
                >
                  Reset selection
                </button>
              )}
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  1. Current Background
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "beginner" as const, label: "Complete Beginner" },
                    { id: "coder" as const, label: "Coding / Tech" },
                    { id: "professional" as const, label: "Working Professional" }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMatcherBackground(opt.id)}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                        matcherBackground === opt.id
                          ? "border-[#102B50] bg-[#102B50] text-white"
                          : "border-slate-200 bg-[#F8FAFD] text-slate-600 hover:border-[#D7B45A]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  2. Primary Goal
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "foundations" as const, label: "Understand AI Systems" },
                    { id: "genai" as const, label: "Build with LLMs & GenAI" },
                    { id: "ml" as const, label: "Master Data & Models" }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMatcherGoal(opt.id)}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                        matcherGoal === opt.id
                          ? "border-[#102B50] bg-[#102B50] text-white"
                          : "border-slate-200 bg-[#F8FAFD] text-slate-600 hover:border-[#D7B45A]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {matchedProgram && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E8D6A5] bg-[#FFF9E9] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-[2px] text-[#B28A36]">
                      SUGGESTED PATHWAY
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#102B50]">
                      {matchedProgram.title} — {matchedProgram.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPathway(matchedProgram)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#102B50] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1C416E]"
                  >
                    Preview Pathway Map
                    <ArrowRight size={15} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </FloatBox>
          <ConceptFlowPreview
            onSelectPathway={(title) => {
              const found = programs.find((p) => p.title === title);
              if (found) setSelectedPathway(found);
            }}
          />
        </div>
      </section>

      {/* G7. JOB BOARD */}
      <JobBoard onCtaHover={setCtaBoost} />

      {/* G8. ABOUT (architectural floating white box) */}
      <section id="about" className="px-6 py-20">
        <FloatBox lift={false} className="float-box-architectural mx-auto max-w-7xl p-8 md:p-14">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <span className="font-mono-label text-xs font-semibold tracking-[3px] text-[#B28A36]">
                ABOUT VYOM ACADEMY
              </span>
              <h2 className="font-display mt-5 text-4xl font-bold leading-tight text-[#102B50] md:text-5xl">
                Empowering Minds for an Intelligent Future.
              </h2>
            </div>

            <div>
              <p className="leading-8 text-slate-600">
                Vyom Academy aims to bridge the gap between education
                and emerging technology. Our vision is to make modern
                technology learning accessible to students, professionals
                and lifelong learners.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Practical and technology-focused learning",
                  "Opportunities for continuous skill development",
                  "A learning community for curious minds"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      className="shrink-0 text-[#B28A36]"
                      size={20}
                    />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FloatBox>
      </section>

      {/* G9. FEEDBACK */}
      <FeedbackSection />

      {/* G10. CALL TO ACTION (darker banner with shimmering gradient rim) */}
      <section className="px-6 py-20">
        <div className="cta-shimmer-shell mx-auto max-w-6xl shadow-[0_0_80px_-10px_rgba(215,180,90,0.3)]">
          <div className="overflow-hidden rounded-[24px] bg-gradient-to-br from-[#040d1f] to-[#0a1b3d] px-7 py-14 text-center text-white md:px-16">
            <Target className="mx-auto mb-5 text-[#D7B45A]" size={38} />
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Your Future Starts with Learning.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100/70">
              Take the first step towards understanding the technology
              that is shaping tomorrow.
            </p>
            <a
              href="#programs"
              onMouseEnter={() => setCtaBoost(true)}
              onMouseLeave={() => setCtaBoost(false)}
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D7B45A] px-7 py-4 font-bold text-[#09182E] transition hover:-translate-y-0.5 hover:bg-[#E9CD83]"
            >
              Start Exploring
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* G11. FOOTER */}
      <footer className="border-t border-white/5 bg-[#030916] px-6 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <h2 className="text-2xl font-extrabold tracking-wide">
                VYOM ACADEMY
              </h2>
              <p className="mt-3 text-sm text-blue-100/50">
                Learn. Innovate. Excel.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#D7B45A]">
                Vyom Academy | By DN Marketing
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-blue-100/70">
              {navItems.map(([label, link]) => (
                <a
                  key={label}
                  href={link}
                  className="transition hover:text-[#D7B45A]"
                >
                  {label}
                </a>
              ))}

                            <Link
                to="/counsellor"
                className="transition hover:text-[#D7B45A]"
              >
                Counsellor Login
              </Link>

              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                aria-pressed={motionPaused}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-blue-100/80 transition hover:border-[#D7B45A]/50 hover:text-[#D7B45A]"
              >
                {motionPaused ? <Play size={13} /> : <Pause size={13} />}
                {motionPaused ? "Resume Motion" : "Pause Motion"}
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-blue-100/40">
            © {new Date().getFullYear()} Vyom Academy | By DN Marketing. All rights reserved.
          </div>
        </div>
      </footer>

      {/* G11b. TOAST (enrollment confirmations etc.) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 left-1/2 z-[200] -translate-x-1/2"
          >
            <div
              className={
                "flex items-center gap-3 rounded-xl px-5 py-3.5 text-sm font-semibold shadow-2xl " +
                (toast.kind === "success"
                  ? "bg-emerald-600 text-white"
                  : "bg-red-600 text-white")
              }
            >
              {toast.kind === "success" ? (
                <CheckCircle2 size={18} />
              ) : (
                <X size={18} />
              )}
              {toast.text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* G12. INTERACTIVE PATHWAY MAP MODAL */}
      <AnimatePresence>
        {selectedPathway && (
          <PathwayModal
            program={selectedPathway}
            onClose={() => setSelectedPathway(null)}
            onEnroll={handleEnroll}
          />
        )}
      </AnimatePresence>

      {/* G13. STUDENT / TRAINER AUTHENTICATION */}
      <AnimatePresence>
        {activeLogin && (
          <AuthModal
            key={`${activeLogin}-${authMode}-${authInterest}`}
            role={activeLogin}
            initialMode={authMode}
            initialInterest={authInterest}
            onClose={() => setActiveLogin("")}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
