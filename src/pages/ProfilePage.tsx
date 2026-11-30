// src/pages/ProfilePage.tsx
// Profile page for logged-in users.
// Shows the user's account info, the courses they've enrolled in,
// and the job listings they've archived. Visible only when logged in.

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  ExternalLink,
  MapPin,
  BookmarkMinus,
  Bookmark,
  Sparkles,
  UserRound,
  Mail,
  ShieldCheck,
  Trash2
} from "lucide-react";
import { api, type Profile } from "../lib/api";
import { useAuth } from "../lib/auth";

const logoLightSrc = `${import.meta.env.BASE_URL}vyom-logo-light.png`;

const formatDate = (s?: string) => {
  if (!s) return "";
  const d = new Date(s.replace(" ", "T") + "Z");
  if (isNaN(d.getTime())) return s;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
};

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  async function loadProfile() {
    setLoading(true);
    setError("");
    try {
      const { profile } = await api.getProfile();
      setProfile(profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load profile");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleUnenroll(courseTitle: string) {
    setBusyId(-1);
    try {
      await api.unenroll(courseTitle);
      await loadProfile();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not un-enroll");
    } finally {
      setBusyId(null);
    }
  }

  async function handleUnarchive(jobId: number) {
    setBusyId(jobId);
    try {
      await api.unarchiveJob(jobId);
      await loadProfile();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not un-archive");
    } finally {
      setBusyId(null);
    }
  }

  async function handleLogout() {
    await logout();
    // navigate to home via Link below; logout() flips user to null which
    // also routes back to the main site via App.tsx.
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030916] text-blue-100">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#D7B45A]/30 border-t-[#D7B45A]" />
          <p className="text-sm">Loading your profile…</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#030916] px-6 text-center text-blue-100">
        <p className="mb-4 text-lg">You are not signed in.</p>
        <Link
          to="/"
          className="rounded-lg bg-[#D7B45A] px-6 py-3 font-bold text-[#102B50] transition hover:bg-[#E9CD83]"
        >
          Back to home
        </Link>
      </div>
    );
  }

  const isStudent = profile.role === "Student";

  return (
    <div className="min-h-screen bg-[#030916] text-white">
      {/* sticky header bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#030916]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={logoLightSrc}
              alt="Vyom Academy"
              className="h-9 w-9 object-contain"
            />
            <div>
              <p className="text-sm font-extrabold tracking-wide">VYOM ACADEMY</p>
              <p className="text-[9px] font-bold tracking-[2px] text-[#D7B45A]">
                MY PROFILE
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-white/10"
            >
              <ArrowLeft size={16} /> Back to site
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-[#D7B45A] px-4 py-2 text-[13px] font-bold text-[#09182E] transition hover:bg-[#E9CD83]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 md:px-8 md:py-14">
        {error && (
          <div className="mb-6 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* --- account card --- */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1d3d] to-[#040c1c] p-7 md:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D7B45A]/30 bg-[#0d2246] text-[#D7B45A]">
                {isStudent ? <GraduationCap size={30} /> : <UserRound size={30} />}
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7B45A]/30 bg-[#D7B45A]/10 px-3 py-1 text-[11px] font-semibold tracking-[2px] text-[#E8CA7A]">
                  <ShieldCheck size={14} />
                  {profile.role.toUpperCase()} ACCOUNT
                </span>
                <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">
                  {profile.name}
                </h1>
                <p className="mt-1 text-sm text-blue-100/70">
                  Member since {formatDate(profile.createdAt)}
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#D7B45A]">
                  <Mail size={13} /> Email
                </div>
                <p className="mt-1 break-all text-sm text-blue-50">{profile.email}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#D7B45A]">
                  <Sparkles size={13} /> Interest
                </div>
                <p className="mt-1 text-sm text-blue-50">
                  {profile.interest || "—"}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* --- summary chips --- */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-100/60">
              <GraduationCap size={14} /> Enrolled courses
            </div>
            <p className="mt-1 text-3xl font-extrabold text-[#D7B45A]">
              {profile.enrollments.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-100/60">
              <Bookmark size={14} /> Archived jobs
            </div>
            <p className="mt-1 text-3xl font-extrabold text-[#D7B45A]">
              {profile.archivedJobs.length}
            </p>
          </div>
        </div>

        {/* --- enrolled courses --- */}
        <section className="mt-12">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-extrabold md:text-2xl">
                Enrolled Courses
              </h2>
              <p className="mt-1 text-sm text-blue-100/60">
                Courses you've enrolled in through Vyom Academy.
              </p>
            </div>
            <Link
              to="/#programs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D7B45A] hover:underline"
            >
              Browse more courses
            </Link>
          </div>

          {profile.enrollments.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D7B45A]/30 bg-[#0d2246] text-[#D7B45A]">
                <GraduationCap size={26} />
              </div>
              <h3 className="mt-5 text-lg font-bold">No courses yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-blue-100/60">
                When you enroll in a course from the Programs section, it will
                appear here so you can track your learning journey.
              </p>
              <Link
                to="/#programs"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D7B45A] px-5 py-3 text-sm font-bold text-[#09182E] transition hover:bg-[#E9CD83]"
              >
                Explore programs
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {profile.enrollments.map((e, idx) => (
                <motion.div
                  key={`${e.courseTitle}-${e.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#D7B45A]/40 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102B50] text-[#D7B45A]">
                      <CheckCircle2 size={22} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{e.courseTitle}</h4>
                      <p className="mt-1 text-xs text-blue-100/60">
                        Enrolled {formatDate(e.enrolledAt || e.created_at)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleUnenroll(e.courseTitle)}
                    disabled={busyId === -1}
                    title="Remove from my courses"
                    className="rounded-lg p-2 text-blue-100/50 transition hover:bg-white/10 hover:text-red-300 disabled:opacity-40"
                  >
                    <Trash2 size={17} />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* --- archived jobs --- */}
        <section className="mt-14">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-extrabold md:text-2xl">
                Archived Jobs
              </h2>
              <p className="mt-1 text-sm text-blue-100/60">
                Job opportunities you've saved for later.
              </p>
            </div>
            <Link
              to="/#jobs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D7B45A] hover:underline"
            >
              Browse more jobs
            </Link>
          </div>

          {profile.archivedJobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D7B45A]/30 bg-[#0d2246] text-[#D7B45A]">
                <BriefcaseBusiness size={26} />
              </div>
              <h3 className="mt-5 text-lg font-bold">No archived jobs yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-blue-100/60">
                When you archive a job listing from the Jobs &amp; Careers
                section, it will be saved here for quick access.
              </p>
              <Link
                to="/#jobs"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D7B45A] px-5 py-3 text-sm font-bold text-[#09182E] transition hover:bg-[#E9CD83]"
              >
                Browse jobs
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {profile.archivedJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#D7B45A]/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102B50] text-[#D7B45A]">
                        <Building2 size={21} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{job.title}</h4>
                        <p className="mt-1 text-sm text-blue-100/70">
                          {job.company}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#D7B45A]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E8CA7A]">
                      Archived
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-xs text-blue-100/70">
                    {job.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} /> {job.location}
                      </span>
                    )}
                    {job.type && (
                      <span className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={14} /> {job.type}
                      </span>
                    )}
                    {job.experience && (
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} /> {job.experience}
                      </span>
                    )}
                  </div>

                  {job.description && (
                    <p className="mt-4 line-clamp-3 text-sm leading-7 text-blue-100/80">
                      {job.description}
                    </p>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-[11px] text-blue-100/50">
                      Saved {formatDate(job.archivedAt)}
                    </span>
                    <div className="flex items-center gap-3">
                      {job.applyUrl && (
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D7B45A] hover:underline"
                        >
                          Apply <ExternalLink size={13} />
                        </a>
                      )}
                      <button
                        onClick={() => handleUnarchive(job.id)}
                        disabled={busyId === job.id}
                        title="Remove from archive"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-blue-100/80 transition hover:border-red-400/40 hover:text-red-300 disabled:opacity-40"
                      >
                        <BookmarkMinus size={14} /> Unarchive
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="mt-16 border-t border-white/10 py-6 text-center text-xs text-blue-100/40">
        © {new Date().getFullYear()} Vyom Academy | By DN Marketing
      </footer>
    </div>
  );
}
