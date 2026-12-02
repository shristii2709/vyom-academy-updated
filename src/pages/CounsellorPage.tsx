// src/pages/CounsellorPage.tsx
// Counsellor portal at /counsellor.
//  - Create account: needs the company secret key + a password the counsellor chooses
//  - Sign in: email + password
//  - Dashboard: every "request a call" student, with details, and a call tracker:
//    To call / Called / Call again / Ask feedback / Closed (+ notes & follow-up date)

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Archive,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Inbox,
  KeyRound,
  Loader2,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  PhoneCall,
  PhoneForwarded,
  RefreshCw,
  Search,
  Star,
  UserRound
} from "lucide-react";
import {
  api,
  type CallbackRequest,
  type CallbackStatus,
  type Counsellor
} from "../lib/api";

const logoLightSrc = `${import.meta.env.BASE_URL}vyom-logo-light.png`;

type Tab = "All" | CallbackStatus;

const TABS: { key: Tab; label: string; hint: string; icon: typeof Inbox }[] = [
  { key: "New", label: "To call", hint: "Not called yet", icon: PhoneCall },
  { key: "Called", label: "Called", hint: "Already spoken to", icon: CheckCircle2 },
  { key: "Call Again", label: "Call again", hint: "Needs another call", icon: PhoneForwarded },
  { key: "Ask Feedback", label: "Ask feedback", hint: "Request a review", icon: Star },
  { key: "Closed", label: "Closed", hint: "Nothing left to do", icon: Archive },
  { key: "All", label: "All", hint: "Every request", icon: Inbox }
];

const STATUS_BUTTONS: { status: CallbackStatus; label: string }[] = [
  { status: "Called", label: "Called" },
  { status: "Call Again", label: "Call again" },
  { status: "Ask Feedback", label: "Ask for feedback" },
  { status: "Closed", label: "Close" },
  { status: "New", label: "Back to 'To call'" }
];

const statusStyle: Record<CallbackStatus, string> = {
  New: "border-[#D7B45A]/50 bg-[#D7B45A]/15 text-[#E9CD83]",
  Called: "border-sky-400/40 bg-sky-400/10 text-sky-200",
  "Call Again": "border-orange-400/40 bg-orange-400/10 text-orange-200",
  "Ask Feedback": "border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-200",
  Closed: "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
};

const statusLabel: Record<CallbackStatus, string> = {
  New: "TO CALL",
  Called: "CALLED",
  "Call Again": "CALL AGAIN",
  "Ask Feedback": "ASK FEEDBACK",
  Closed: "CLOSED"
};

const todayStr = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

function formatWhen(s: string) {
  const d = new Date(s.replace(" ", "T") + "Z");
  if (isNaN(d.getTime())) return s;
  return d.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

const fieldCls =
  "w-full rounded-xl border border-white/15 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-blue-100/40 focus:border-[#D7B45A]";

/* ================================================================
   Sign in / create account
================================================================ */
function AuthScreen({ onDone }: { onDone: (c: Counsellor) => void }) {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    secretKey: ""
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "register" && form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      const { counsellor } =
        mode === "register"
          ? await api.counsellorRegister({
              name: form.name,
              email: form.email,
              password: form.password,
              secretKey: form.secretKey
            })
          : await api.counsellorLogin({
              email: form.email,
              password: form.password
            });
      onDone(counsellor);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  const icon = (Icon: typeof Mail) => (
    <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100/50" />
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030916] px-6 py-10 text-white">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1d3d] to-[#040c1c] p-8"
      >
        <img src={logoLightSrc} alt="Vyom Academy" className="h-12 w-12 object-contain" />
        <p className="font-mono-label mt-5 text-xs font-semibold tracking-[3px] text-[#D7B45A]">
          COUNSELLOR PORTAL
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold">
          {mode === "signin" ? "Welcome back" : "Create your counsellor account"}
        </h1>
        <p className="mt-2 text-sm text-blue-100/70">
          {mode === "signin"
            ? "Sign in to see your call list."
            : "Use the secret key given by the company, then choose your own password."}
        </p>

        <div className="mt-5 grid grid-cols-2 rounded-xl border border-white/10 bg-white/[0.03] p-1 text-sm font-semibold">
          {(["signin", "register"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setError("");
              }}
              className={`rounded-lg py-2 transition ${
                mode === m ? "bg-[#D7B45A] text-[#09182E]" : "text-blue-100/70 hover:text-white"
              }`}
            >
              {m === "signin" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-3.5">
          {mode === "register" && (
            <div className="relative">
              {icon(UserRound)}
              <input required value={form.name} onChange={set("name")} placeholder="Full name" className={fieldCls} />
            </div>
          )}
          <div className="relative">
            {icon(Mail)}
            <input required type="email" value={form.email} onChange={set("email")} placeholder="Email address" className={fieldCls} />
          </div>
          <div className="relative">
            {icon(LockKeyhole)}
            <input required type="password" value={form.password} onChange={set("password")} placeholder={mode === "register" ? "Create a password (min 6 characters)" : "Password"} className={fieldCls} />
          </div>
          {mode === "register" && (
            <>
              <div className="relative">
                {icon(LockKeyhole)}
                <input required type="password" value={form.confirm} onChange={set("confirm")} placeholder="Confirm password" className={fieldCls} />
              </div>
              <div className="relative">
                {icon(KeyRound)}
                <input required type="password" value={form.secretKey} onChange={set("secretKey")} placeholder="Company secret key" className={fieldCls} />
              </div>
            </>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-200">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D7B45A] px-6 py-3.5 font-bold text-[#09182E] transition hover:bg-[#E9CD83] disabled:opacity-70"
        >
          {busy ? <Loader2 size={18} className="animate-spin" /> : mode === "signin" ? "Sign in" : "Create account"}
        </button>

        <Link to="/" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-blue-100/60 hover:text-[#D7B45A]">
          <ArrowLeft size={14} /> Back to website
        </Link>
      </motion.form>
    </div>
  );
}

/* ================================================================
   One student's request card
================================================================ */
function RequestCard({
  r,
  busy,
  onSave
}: {
  r: CallbackRequest;
  busy: boolean;
  onSave: (
    id: number,
    patch: { status?: CallbackStatus; notes?: string; followUpDate?: string }
  ) => void;
}) {
  const [notes, setNotes] = useState(r.notes);
  const [date, setDate] = useState(r.follow_up_date);
  const digits = r.phone.replace(/[^\d]/g, "");
  const dirty = notes !== r.notes || date !== r.follow_up_date;

  const today = todayStr();
  const due =
    r.status === "Call Again" && r.follow_up_date
      ? r.follow_up_date < today
        ? "overdue"
        : r.follow_up_date === today
        ? "today"
        : ""
      : "";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b1d3d] to-[#040c1c] p-5 md:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold">{r.name}</h3>
          <p className="mt-0.5 text-xs text-blue-100/60">
            Requested {formatWhen(r.created_at)}
            {r.user_id ? " · registered student" : ""}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {due && (
            <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${due === "overdue" ? "bg-red-500/20 text-red-200" : "bg-amber-400/20 text-amber-200"}`}>
              {due === "overdue" ? "OVERDUE" : "DUE TODAY"}
            </span>
          )}
          <span className={`rounded-full border px-3 py-1 text-[11px] font-bold tracking-wide ${statusStyle[r.status]}`}>
            {statusLabel[r.status]}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <a href={`tel:${r.phone}`} className="inline-flex items-center gap-2 rounded-lg bg-[#D7B45A] px-3.5 py-2 font-bold text-[#09182E] transition hover:bg-[#E9CD83]">
          <Phone size={15} /> {r.phone}
        </a>
        <a href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3.5 py-2 font-semibold transition hover:bg-white/10">
          <MessageCircle size={15} /> WhatsApp
        </a>
        {r.email && (
          <a href={`mailto:${r.email}`} className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3.5 py-2 font-semibold transition hover:bg-white/10">
            <Mail size={15} /> {r.email}
          </a>
        )}
      </div>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="font-mono-label text-[10px] tracking-[2px] text-[#D7B45A]">INTERESTED IN</dt>
          <dd className="mt-1 text-blue-50/90">{r.program || "Not sure yet"}</dd>
        </div>
        <div>
          <dt className="font-mono-label text-[10px] tracking-[2px] text-[#D7B45A]">BEST TIME TO CALL</dt>
          <dd className="mt-1 text-blue-50/90">{r.preferred_time || "Any time"}</dd>
        </div>
        <div>
          <dt className="font-mono-label text-[10px] tracking-[2px] text-[#D7B45A]">HANDLED BY</dt>
          <dd className="mt-1 text-blue-50/90">
            {r.handled_by_name || "Nobody yet"}
            {r.updated_at ? <span className="block text-xs text-blue-100/50">updated {formatWhen(r.updated_at)}</span> : null}
          </dd>
        </div>
      </dl>

      {r.message && (
        <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-blue-100/80">
          <span className="font-mono-label mb-1 block text-[10px] tracking-[2px] text-[#D7B45A]">STUDENT'S MESSAGE</span>
          {r.message}
        </p>
      )}

      {/* counsellor's own notes + follow-up date */}
      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_200px]">
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Your notes about this student (what was discussed, what to ask next...)"
          className="w-full resize-none rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-blue-100/40 focus:border-[#D7B45A]"
        />
        <label className="block">
          <span className="font-mono-label mb-1 flex items-center gap-1.5 text-[10px] tracking-[2px] text-[#D7B45A]">
            <CalendarClock size={12} /> CALL AGAIN ON
          </span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none [color-scheme:dark] focus:border-[#D7B45A]"
          />
        </label>
      </div>
      {dirty && (
        <button
          disabled={busy}
          onClick={() => onSave(r.id, { notes, followUpDate: date })}
          className="mt-3 rounded-lg bg-[#D7B45A] px-4 py-2 text-xs font-bold text-[#09182E] transition hover:bg-[#E9CD83] disabled:opacity-60"
        >
          Save notes &amp; date
        </button>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
        <span className="mr-1 text-xs font-semibold text-blue-100/60">Mark as:</span>
        {STATUS_BUTTONS.map(({ status, label }) => (
          <button
            key={status}
            disabled={busy || r.status === status}
            onClick={() => onSave(r.id, { status, notes, followUpDate: date })}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-default ${
              r.status === status
                ? statusStyle[status]
                : "border-white/20 text-white hover:border-[#D7B45A]/60 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </motion.article>
  );
}

/* ================================================================
   Page
================================================================ */
export default function CounsellorPage() {
  const [me, setMe] = useState<Counsellor | null>(null);
  const [checking, setChecking] = useState(true);
  const [requests, setRequests] = useState<CallbackRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("New");
  const [query, setQuery] = useState("");
  const [onlyMine, setOnlyMine] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { requests } = await api.listCallbacks();
      setRequests(requests);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load requests");
    } finally {
      setLoading(false);
    }
  }, []);

  // Restore the session from the cookie
  useEffect(() => {
    api
      .counsellorMe()
      .then(({ counsellor }) => setMe(counsellor))
      .catch(() => setMe(null))
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (me) load();
  }, [me, load]);

  async function signOut() {
    try {
      await api.counsellorLogout();
    } finally {
      setMe(null);
      setRequests([]);
    }
  }

  async function save(
    id: number,
    patch: { status?: CallbackStatus; notes?: string; followUpDate?: string }
  ) {
    if (!me) return;
    setBusyId(id);
    setError("");
    try {
      await api.updateCallback(id, patch);
      setRequests((rs) =>
        rs.map((r) => {
          if (r.id !== id) return r;
          const status = patch.status ?? r.status;
          return {
            ...r,
            status,
            notes: patch.notes ?? r.notes,
            follow_up_date: patch.followUpDate ?? r.follow_up_date,
            handled_by: status === "New" ? null : r.handled_by ?? me.id,
            handled_by_name: status === "New" ? null : r.handled_by_name ?? me.name,
            updated_at: new Date().toISOString().slice(0, 19).replace("T", " ")
          };
        })
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not save";
      if (/sign|session/i.test(msg)) setMe(null);
      else setError(msg);
    } finally {
      setBusyId(null);
    }
  }

  // "Only mine" hides requests another counsellor is handling (To-call ones are shared).
  const scoped = useMemo(
    () =>
      onlyMine && me
        ? requests.filter((r) => r.status === "New" || r.handled_by === me.id)
        : requests,
    [requests, onlyMine, me]
  );

  const counts = useMemo(() => {
    const c: Record<Tab, number> = { All: scoped.length, New: 0, Called: 0, "Call Again": 0, "Ask Feedback": 0, Closed: 0 };
    for (const r of scoped) c[r.status] += 1;
    return c;
  }, [scoped]);

  const overdueCount = useMemo(
    () =>
      scoped.filter(
        (r) => r.status === "Call Again" && r.follow_up_date && r.follow_up_date <= todayStr()
      ).length,
    [scoped]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = scoped.filter((r) => {
      if (tab !== "All" && r.status !== tab) return false;
      if (!q) return true;
      return [r.name, r.phone, r.email, r.program, r.message, r.notes]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    if (tab === "Call Again") {
      // earliest follow-up first, undated last
      list.sort((a, b) => (a.follow_up_date || "9999").localeCompare(b.follow_up_date || "9999"));
    }
    return list;
  }, [scoped, tab, query]);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030916]">
        <Loader2 className="animate-spin text-[#D7B45A]" />
      </div>
    );
  }

  if (!me) return <AuthScreen onDone={setMe} />;

  return (
    <div className="min-h-screen bg-[#030916] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#030916]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logoLightSrc} alt="Vyom Academy" className="h-9 w-9 object-contain" />
            <div>
              <p className="text-sm font-extrabold tracking-wide">VYOM ACADEMY</p>
              <p className="text-[9px] font-bold tracking-[2px] text-[#D7B45A]">COUNSELLOR DASHBOARD</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2.5 pr-2 sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#D7B45A] to-[#F28C28] text-sm font-extrabold text-[#09182E]">
                {me.name.trim().charAt(0).toUpperCase()}
              </span>
              <span className="text-[13px] font-bold">{me.name}</span>
            </div>
            <button
              onClick={load}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3.5 py-2 text-[13px] font-semibold transition hover:bg-white/10 disabled:opacity-60"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> Refresh
            </button>
            <button
              onClick={signOut}
              className="rounded-lg bg-[#D7B45A] px-4 py-2 text-[13px] font-bold text-[#09182E] transition hover:bg-[#E9CD83]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 md:px-8">
        <h1 className="font-display text-2xl font-bold md:text-3xl">Hello, {me.name.split(" ")[0]} 👋</h1>
        <p className="mt-1 text-sm text-blue-100/70">
          {counts.New} student{counts.New === 1 ? "" : "s"} waiting for a call
          {overdueCount > 0 && (
            <>
              {" "}· <span className="font-semibold text-orange-200">{overdueCount} follow-up{overdueCount === 1 ? "" : "s"} due</span>
            </>
          )}
          .
        </p>

        {error && (
          <div className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {TABS.map(({ key, label, hint, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              title={hint}
              className={`rounded-2xl border p-4 text-left transition ${
                tab === key
                  ? "border-[#D7B45A]/60 bg-[#D7B45A]/10"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <Icon size={17} className="text-[#D7B45A]" />
              <p className="font-display mt-2.5 text-2xl font-bold">{counts[key]}</p>
              <p className="text-xs font-semibold tracking-wide text-blue-100/70">{label}</p>
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, phone, email, program or notes"
              className="w-full rounded-xl border border-white/15 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-blue-100/40 focus:border-[#D7B45A]"
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-blue-100/80">
            <input
              type="checkbox"
              checked={onlyMine}
              onChange={(e) => setOnlyMine(e.target.checked)}
              className="h-4 w-4 accent-[#D7B45A]"
            />
            Only my students
          </label>
        </div>

        <div className="mt-6 space-y-4">
          {loading && requests.length === 0 ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-[#D7B45A]" />
            </div>
          ) : visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-sm text-blue-100/60">
              {requests.length === 0
                ? "No call requests yet. They will show up here as students submit the form."
                : "Nothing here."}
            </div>
          ) : (
            visible.map((r) => (
              <RequestCard key={r.id} r={r} busy={busyId === r.id} onSave={save} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}