import type { ReactNode } from "react";

const card = "rounded-2xl border border-slate-200 bg-white shadow-sm";
const mono = "font-mono text-[10px] uppercase tracking-wide";

function Win({
  file,
  children,
  className = "",
}: {
  file?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${card} p-4 ${className}`}>
      <div className="mb-3 flex items-center gap-1.5">
        {["bg-rose-300", "bg-amber-300", "bg-emerald-300"].map((c) => (
          <span key={c} className={`h-2 w-2 rounded-full ${c}`} />
        ))}
        {file && (
          <span className="ml-auto rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500">
            {file}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

const Pill = ({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: "slate" | "green" | "orange" | "indigo";
}) => (
  <span
    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${{ slate: "bg-slate-100 text-slate-600", green: "bg-emerald-50 text-emerald-700", orange: "bg-amber-50 text-amber-700", indigo: "bg-indigo-50 text-indigo-700" }[tone]}`}
  >
    {children}
  </span>
);

export function HeroVisual() {
  const opts: [string, string, string][] = [
    ["A", "A cabin wrapped in morning mist", "Forest, quiet, wooded crackle"],
    ["B", "A sunny coast with salt-air breezes", "Ocean tide, seafood, salt-air"],
    ["C", "A remote high-altitude mountain peak", "Sharpening crisp cold air, hiking"],
  ];
  return (
    <div className="relative mx-auto w-full max-w-md rotate-[0.6deg]">
      <Win file="weekend-escape.quorvia.app">
        <p className={`${mono} text-amber-700`}>Question 3 of 5</p>
        <h3 className="mt-2 text-lg font-bold leading-snug">
          Where does your mind drift when you think of escaping?
        </h3>
        <div className="mt-4 space-y-2.5">
          {opts.map(([k, a, b], i) => (
            <div
              key={k}
              className={`flex items-center gap-3 rounded-xl border p-3 ${i === 0 ? "border-indigo-500 bg-indigo-50/60 ring-1 ring-indigo-500" : "border-slate-200"} ${i === 1 ? "ml-3" : ""}`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${i === 0 ? "border-indigo-600 bg-indigo-600 text-on-solid" : "border-slate-300"}`}
              >
                {i === 0 ? "✓" : ""}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{a}</p>
                <p className="text-xs text-slate-500">{b}</p>
              </div>
              <span className="rounded bg-slate-100 px-1.5 text-[10px] text-slate-500">{k}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500">
          <span className="font-mono text-emerald-700">
            ● Adapting pathway: Route A (Forest Retreat)
          </span>
          <span>Press Enter ↵</span>
        </div>
      </Win>
      <span className="absolute -bottom-3 left-4 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold shadow-sm">
        <span className="text-emerald-700">●</span> 66.4% Completion Rate
      </span>
    </div>
  );
}

export function LogicVisual() {
  const rule = (n: number, label: string, tone: string, pad: string) => (
    <div className={`${pad}`}>
      <div className="flex items-start gap-2">
        <span
          className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-on-solid ${tone}`}
        >
          Rule {n}
        </span>
        <div className="flex-1 rounded-xl border border-slate-200 bg-white p-3 text-sm font-semibold shadow-sm">
          {label}
        </div>
      </div>
    </div>
  );
  return (
    <Win file="logic-map.config">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <p className={`${mono} text-slate-500`}>Step 01 / Trigger</p>
        <p className="mt-1 text-sm font-semibold">Are you building for a team?</p>
      </div>
      <div className="ml-6 mt-3 space-y-3 border-l-2 border-dashed border-slate-300 pl-4">
        {rule(1, "Show “Team size” & “Collaboration need”", "bg-emerald-600", "")}
        {rule(2, "Show “Sales projects” & “Personal goals”", "bg-amber-700", "ml-3")}
      </div>
    </Win>
  );
}

export function BuilderVisual() {
  return (
    <Win>
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold">◇ Form Architect</span>
        <Pill tone="indigo">Active Draft</Pill>
      </div>
      <div className="grid grid-cols-[8.5rem_1fr] gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
          <p className={`${mono} mb-2 text-slate-500`}>Drag Blocks</p>
          {["Short Answer", "Multiple Choice", "Email Address", "Rating Scale"].map((b) => (
            <div
              key={b}
              className="mb-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-2 py-1.5 text-[11px]"
            >
              {b}
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border-2 border-dashed border-indigo-300 p-3">
            <div className="flex justify-between">
              <span className={`${mono} text-indigo-600`}>Block 1: Short Answer</span>
              <Pill tone="orange">Required</Pill>
            </div>
            <p className="mt-1.5 text-sm font-semibold">
              What is your primary goal for this getaway?
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="flex justify-between">
              <span className={`${mono} text-slate-500`}>Block 2: Multiple Choice</span>
              <Pill>Optional</Pill>
            </div>
            <p className="mt-1.5 text-sm font-semibold">Which destination style speaks to you?</p>
            <p className="mt-1 text-xs text-slate-500">
              ○ Wind-swept shores
              <br />○ Sunny coast
            </p>
          </div>
        </div>
      </div>
    </Win>
  );
}

export function RouteVisual() {
  return (
    <div className="relative mx-auto max-w-sm -rotate-1">
      <div className={`${card} p-4`}>
        <p className={`${mono} text-amber-700`}>Submission #208</p>
        <p className="mt-2 text-sm font-medium">
          “A cozy forest cabin in morning mist. Must have a fireplace and outdoor deck.”
        </p>
        <div className="mt-3 flex items-center justify-between">
          <Pill tone="indigo">Route B</Pill>
          <span className="text-[11px] text-slate-500">just now</span>
        </div>
      </div>
      <span className="mt-6 ml-auto block w-fit rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-amber-700 shadow-sm">
        ✦ Auto-categorized
      </span>
    </div>
  );
}

export function ScoringVisual() {
  const rows: [string, string, string][] = [
    ["Q1 Team Collaboration Need", "+40 pts", "High"],
    ["Q2 Estimated Volume Filter", "+30 pts", "Enterprise"],
    ["Q3 Custom Integration Query", "+14 pts", "Medium"],
  ];
  return (
    <div className={`${card} p-5`}>
      <h3 className="font-bold">Scoring & Results</h3>
      <p className="mt-1 text-sm text-slate-600">
        Evaluate and score responses automatically as they are completed. Assign weights to specific
        answers to generate comprehensive metrics, scores, or grading parameters instantly.
      </p>
      <div className="mt-4 rounded-xl border border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-indigo-500 text-sm font-bold">
            84
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold">Premium Fit Match</p>
            <p className="text-xs text-slate-500">Calculated from 3 weighted answers</p>
          </div>
          <Pill tone="green">Passed threshold</Pill>
        </div>
        <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
          {rows.map(([a, b, c]) => (
            <div key={a} className="flex justify-between font-mono text-[11px]">
              <span className="text-slate-600">{a}</span>
              <span className="font-bold text-indigo-700">
                {b} <span className="font-normal text-slate-500">({c})</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OutcomeVisual() {
  return (
    <div className="rounded-2xl bg-indigo-600 p-5 text-on-solid">
      <h3 className="font-bold">Personalized Outcomes</h3>
      <p className="mt-1 text-sm text-on-solid/90">
        Deliver unique recommendations or custom end screens based on respondent segments. Show
        tailored products, custom guides, or specific booking links tailored to their exact answers.
      </p>
      <div className="mt-4 rounded-xl bg-white p-4 text-slate-900">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-bold">Your Match: Forest Retreat Pack</p>
            <p className="text-[11px] text-slate-500">
              Based on “What escapes you?” & “Style” choices
            </p>
          </div>
          <Pill tone="orange">98% match</Pill>
        </div>
        <p className="mt-3 text-xs text-slate-600">
          Includes a curated 3-day cabin itinerary, local trail maps, and fireplace-specific
          preparation guide.
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-mono text-sm font-bold text-indigo-700">
            $349 <span className="text-[10px] font-normal text-slate-500">/ package value</span>
          </span>
          <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-on-solid">
            View Custom Guide
          </span>
        </div>
      </div>
    </div>
  );
}

export function ControlVisual() {
  return (
    <div className={`${card} mx-auto max-w-sm space-y-4 p-5`}>
      <p className={`${mono} text-slate-500`}>Response Constraints</p>
      <div>
        <div className="flex justify-between text-sm font-semibold">
          <span>Response Quota Limit</span>
          <span className="font-mono text-amber-700">93% filled</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-slate-100">
          <div className="h-2 w-[93%] rounded-full bg-amber-700" />
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500">
          Form closes automatically at 100 responses.
        </p>
      </div>
      <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
        <span>
          <span className="text-emerald-700">●</span> Autosave Engine
        </span>
        <Pill tone="green">Active</Pill>
      </div>
      <div>
        <p className="text-xs font-semibold">Enter Business Email</p>
        <div className="mt-1.5 flex items-center justify-between rounded-lg border border-rose-300 px-3 py-2 text-xs">
          <span>hello@gmail.com</span>
          <span className="font-mono text-[10px] text-rose-700">Invalid domain</span>
        </div>
      </div>
    </div>
  );
}

export function AnalyticsVisual() {
  const stats: [string, string, string][] = [
    ["Completion Rate", "86.4%", "+4.2% from last week"],
    ["Avg. Time to Complete", "2m 14s", "Min time average"],
    ["Total Submissions", "1,240", "+98 active today"],
  ];
  const funnel: [string, string, number, string][] = [
    ["Step 1: Opened", "100% (1,435 respondents)", 100, "bg-indigo-500"],
    ["Step 2: Started", "94% (1,350 respondents)", 94, "bg-indigo-600"],
    ["Step 3: Question 3", "88% (1,277 respondents)", 88, "bg-indigo-600"],
    ["Step 4: Completed", "86.4% (1,240 completions)", 86, "bg-emerald-600"],
  ];
  return (
    <div className={`${card} p-5`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`${mono} text-slate-500`}>Real-time Performance</p>
          <h3 className="font-bold">Weekend Escape Planner Analytics</h3>
        </div>
        <div className="flex gap-2">
          <Pill>Last 7 Days</Pill>
          <Pill tone="indigo">● Live Feed</Pill>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {stats.map(([a, b, c]) => (
          <div key={a} className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs text-slate-500">{a}</p>
            <p className="mt-1 text-2xl font-bold">{b}</p>
            <p className="text-[11px] text-emerald-700">{c}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold">Respondent Journey Funnel</p>
      <div className="mt-3 space-y-2.5">
        {funnel.map(([a, b, w, c]) => (
          <div key={a}>
            <span className="font-mono text-[10px] text-slate-500">{a}</span>
            <div className="mt-1 h-6 rounded-md bg-slate-100">
              <div
                className={`flex h-6 items-center rounded-md px-2 text-[10px] font-semibold text-on-solid ${c}`}
                style={{ width: `${w}%` }}
              >
                {b}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LanguagesVisual() {
  return (
    <div className={`${card} mx-auto max-w-md p-5`}>
      <div className="flex items-center justify-between">
        <span className={`${mono} text-slate-500`}>Translation Sync Engine</span>
        <Pill tone="green">● Auto-translated</Pill>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {["English (EN)", "Español (ES)", "Français (FR)", "Deutsch (DE)"].map((l, i) => (
          <span
            key={l}
            className={`rounded-lg border px-3 py-1 text-xs ${i === 0 ? "border-indigo-500 bg-indigo-50 font-semibold text-indigo-700" : "border-slate-200"}`}
          >
            {l}
          </span>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-slate-200 p-3">
        <p className={`${mono} text-amber-700`}>Active Translation</p>
        <p className="mt-1 text-sm font-semibold">
          Where does your mind drift when you think of escaping?
        </p>
        <p className={`${mono} mt-3 text-slate-500`}>Spanish Sync</p>
        <p className="mt-1 text-xs text-slate-600">
          ¿Dónde divaga tu mente cuando piensas en escapar?
        </p>
      </div>
    </div>
  );
}
