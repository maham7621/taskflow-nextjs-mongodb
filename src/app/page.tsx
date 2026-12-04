import Link from "next/link";
import { ArrowRight, BarChart3, Check, Layers3, Search } from "lucide-react";

const features = [
  {
    icon: Layers3,
    title: "Every project, in one place",
    description: "Keep client work, priorities, and due dates together instead of across scattered tabs.",
  },
  {
    icon: Search,
    title: "Find the next thing fast",
    description: "Search by project or client and narrow your view to exactly the work you need.",
  },
  {
    icon: BarChart3,
    title: "A clearer view of progress",
    description: "See what is moving, what is finished, and what needs your attention at a glance.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-ink">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
            <Layers3 size={19} />
          </span>
          <span className="text-xl">taskflow</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link className="hidden px-4 py-2 text-sm font-semibold text-slate-600 hover:text-ink sm:inline-flex" href="/login">
            Log in
          </Link>
          <Link className="button-primary !py-2.5" href="/register">
            Get started <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-10 lg:pb-28 lg:pt-20">
        <div className="absolute -left-40 top-16 -z-10 h-96 w-96 rounded-full bg-violet-100/70 blur-3xl" />
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Your work, in flow
          </div>
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Client work, <span className="text-brand">without</span> the chaos.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            One calm workspace for your projects, clients, and next deadlines. Spend less time chasing updates and more time doing your best work.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/register" className="button-primary px-6 py-3.5">
              Start organizing <ArrowRight size={17} />
            </Link>
            <Link href="/login" className="button-secondary px-6 py-3.5">
              I already have an account
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
            {["Simple project tracking", "Built for client work", "Always in sync"].map((item) => (
              <span className="inline-flex items-center gap-2" key={item}>
                <Check size={15} className="text-emerald-600" /> {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-6 -top-8 h-40 w-40 rounded-full bg-amber-100/80 blur-2xl" />
          <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-[0_35px_90px_-40px_rgba(47,45,97,0.35)] sm:p-5">
            <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4">
              <div>
                <p className="text-sm font-bold">Your workspace</p>
                <p className="mt-1 text-xs text-slate-400">Monday, September 16</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">All on track</span>
            </div>
            <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
              {[
                ["12", "Projects"],
                ["4", "In progress"],
                ["8", "Completed"],
              ].map(([value, label]) => (
                <div className="rounded-2xl bg-slate-50 p-3 sm:p-4" key={label}>
                  <p className="text-xl font-bold sm:text-2xl">{value}</p>
                  <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2.5">
              {[
                ["Brand identity refresh", "Morrow Coffee", "In Progress", "bg-violet-50 text-violet-700", "72%"],
                ["Spring launch campaign", "Northstar Studio", "Pending", "bg-amber-50 text-amber-700", "28%"],
                ["Product landing page", "Fern & Field", "Completed", "bg-emerald-50 text-emerald-700", "100%"],
              ].map(([title, client, status, color, progress]) => (
                <div className="rounded-2xl border border-slate-100 p-3.5 sm:p-4" key={title}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold">{title}</p>
                      <p className="mt-1 text-xs text-slate-400">{client}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${color}`}>{status}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-brand" style={{ width: progress }} />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400">{progress}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-card sm:flex">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Check size={18} /></span>
              <div><p className="text-xs font-bold">Project completed</p><p className="mt-0.5 text-[10px] text-slate-400">Nice work, keep it going</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-canvas/70 px-6 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">Less busywork, more momentum</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to move work forward.</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card" key={title}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-brand"><Icon size={20} /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-7 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <Link href="/" className="font-bold text-slate-600">taskflow</Link>
        <p>Thoughtful project tracking for independent teams.</p>
      </footer>
    </main>
  );
}
