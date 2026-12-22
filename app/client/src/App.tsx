import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
CartesianGrid,
Line,
LineChart,
ResponsiveContainer,
Tooltip,
XAxis,
YAxis,
} from "recharts";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api, type ApiResponse } from "./api";
import {
CHAKRAS,
CHECKLIST,
DISCLAIMER,
EXERCISES,
EXERCISE_GROUPS,
FOOD_KAM,
FOOD_KHAO,
HONESTY_NOT_SUPPORTED,
HONESTY_SUPPORTED,
MEAL_TIMELINE,
RULES,
TEACHINGS,
TRADITIONS,
URGE_STEPS,
type Exercise,
type Honesty,
} from "./content";

type State = ApiResponse<typeof api, "getState">;
type DayState = State["days"][number];
type TabId = "today" | "exercises" | "rules" | "food" | "traditions" | "map" | "progress";

const TABS: { id: TabId; short: string; full: string }[] = [
  { id: "today", short: "Today", full: "Today" },
  { id: "exercises", short: "Exercises", full: "Exercises" },
  { id: "rules", short: "Rules", full: "Rules & Habits" },
  { id: "food", short: "Food", full: "Food — Khanpaan" },
  { id: "traditions", short: "Traditions", full: "Traditions — Masters kya kehte hain" },
  { id: "map", short: "Map", full: "Energy Map" },
  { id: "progress", short: "Progress", full: "Progress" },
];

function dateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}
function todayStr(): string {
  return dateStr(new Date());
}
function shiftDateStr(s: string, days: number): string {
  const d = new Date(`${s}T00:00:00`);
  d.setDate(d.getDate() + days);
  return dateStr(d);
}
function prettyDate(s: string): string {
  return new Date(`${s}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

const CHIP_STYLES: Record<Honesty, string> = {
  Traditional: "bg-amber-100 text-amber-900 border-amber-300",
  Ancient: "bg-stone-200 text-stone-800 border-stone-400",
  "Modern revival": "bg-teal-100 text-teal-900 border-teal-300",
  "Modern research": "bg-indigo-100 text-indigo-900 border-indigo-300",
};
const CHIP_LABELS: Record<Honesty, string> = {
  Traditional: "Traditional teaching",
  Ancient: "Ancient source",
  "Modern revival": "Modern revival",
  "Modern research": "Modern research",
};

function Chip({ label }: { label: Honesty }) {
  return (
    <span
      className={`inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${CHIP_STYLES[label]}`}
    >
      {CHIP_LABELS[label]}
    </span>
  );
}

function exerciseById(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id);
}

// ---------------- Timer ----------------

function PracticeTimer({ minutes }: { minutes: number }) {
  const [total, setTotal] = useState(minutes * 60);
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    setTotal(minutes * 60);
    setLeft(minutes * 60);
    setRunning(false);
    doneRef.current = false;
  }, [minutes]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          setRunning(false);
          if (!doneRef.current) {
            doneRef.current = true;
            try {
              const Ctx = window.AudioContext;
              if (Ctx) {
                const ac = new Ctx();
                const osc = ac.createOscillator();
                const gain = ac.createGain();
                osc.frequency.value = 660;
                gain.gain.value = 0.08;
                osc.connect(gain).connect(ac.destination);
                osc.start();
                osc.stop(ac.currentTime + 0.6);
              }
            } catch {
              /* sound is optional */
            }
          }
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const finished = left === 0 && total > 0;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-warm)] p-4">
      <p className="text-center font-display text-4xl font-semibold tabular-nums" aria-live="polite">
        {finished ? "Ho gaya ✓" : `${mm}:${ss}`}
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {[1, 3, 5, 10, 15, 20].map((m) => (
          <button
            key={m}
            type="button"
            aria-label={`Set timer ${m} minutes`}
            onClick={() => {
              setTotal(m * 60);
              setLeft(m * 60);
              setRunning(false);
              doneRef.current = false;
            }}
            className={`rounded-full border px-3 py-1 text-sm ${
              total === m * 60
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            {m}m
          </button>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-2">
        <button
          type="button"
          aria-label={running ? "Pause timer" : "Start timer"}
          onClick={() => {
            if (left === 0) setLeft(total);
            doneRef.current = false;
            setRunning((r) => !r);
          }}
          className="rounded-full bg-[var(--accent)] px-6 py-2 font-medium text-white"
        >
          {running ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          aria-label="Reset timer"
          onClick={() => {
            setLeft(total);
            setRunning(false);
            doneRef.current = false;
          }}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

// ---------------- Shared bits ----------------

function DisclaimerLine() {
  return <p className="mt-8 text-center text-xs leading-relaxed text-[var(--dim)]">{DISCLAIMER}</p>;
}

function SectionTitle({ children }: { children: string }) {
  return <h2 className="font-display text-2xl font-semibold">{children}</h2>;
}

// ---------------- App ----------------

export function App() {
  const [tab, setTab] = useState<TabId>("today");
  const [openExerciseId, setOpenExerciseId] = useState<string | null>(null);
  const today = todayStr();
  const queryClient = useQueryClient();

  const state = useQuery({
    queryKey: ["ue-state", today],
    queryFn: () => api.getState({ today }),
  });

  const refresh = (data: State) => {
    queryClient.setQueryData(["ue-state", today], data);
  };

  const toggleItem = useMutation({
    mutationFn: async (v: { itemId: string; done: boolean }) =>
      api.setItemDone({ today, date: today, itemId: v.itemId, done: v.done }),
    onSuccess: refresh,
    onError: () => queryClient.invalidateQueries({ queryKey: ["ue-state"] }),
  });
  const addExercise = useMutation({
    mutationFn: async (exerciseId: string) =>
      api.addExerciseToDay({ today, date: today, exerciseId }),
    onSuccess: refresh,
    onError: () => queryClient.invalidateQueries({ queryKey: ["ue-state"] }),
  });
  const removeExercise = useMutation({
    mutationFn: async (exerciseId: string) =>
      api.removeExerciseFromDay({ today, date: today, exerciseId }),
    onSuccess: refresh,
    onError: () => queryClient.invalidateQueries({ queryKey: ["ue-state"] }),
  });
  const setRating = useMutation({
    mutationFn: async (rating: number) => api.setEnergyRating({ today, date: today, rating }),
    onSuccess: refresh,
    onError: () => queryClient.invalidateQueries({ queryKey: ["ue-state"] }),
  });

  const day: DayState = useMemo(() => {
    const found = state.data?.days.find((d) => d.date === today);
    return found ?? { date: today, completed: [], added: [], energyRating: null };
  }, [state.data, today]);

  const openExercise = (id: string) => {
    setOpenExerciseId(id);
    setTab("exercises");
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-28 pt-4">
        {state.isPending ? (
          <p className="py-16 text-center text-[var(--dim)]">Loading your practice…</p>
        ) : state.isError ? (
          <div className="py-16 text-center">
            <p className="text-[var(--dim)]">Saved progress load nahi hua.</p>
            <button
              type="button"
              onClick={() => state.refetch()}
              className="mt-3 rounded-full bg-[var(--accent)] px-5 py-2 text-white"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {tab === "today" && (
              <TodayTab
                today={today}
                day={day}
                streak={state.data?.streak ?? 0}
                onToggle={(itemId, done) => toggleItem.mutate({ itemId, done })}
                onOpenExercise={openExercise}
                onRemoveAdded={(id) => removeExercise.mutate(id)}
                rating={day.energyRating}
                onRate={(r) => setRating.mutate(r)}
                goTraditions={() => setTab("traditions")}
                goMap={() => setTab("map")}
              />
            )}
            {tab === "exercises" && (
              <ExercisesTab
                openId={openExerciseId}
                setOpenId={setOpenExerciseId}
                addedToday={day.added}
                onAdd={(id) => addExercise.mutate(id)}
              />
            )}
            {tab === "rules" && (
              <RulesTab
                completed={day.completed}
                onToggle={(itemId, done) => toggleItem.mutate({ itemId, done })}
              />
            )}
            {tab === "food" && <FoodTab />}
            {tab === "traditions" && <TraditionsTab />}
            {tab === "map" && <MapTab onOpenExercise={openExercise} />}
            {tab === "progress" && (
              <ProgressTab days={state.data?.days ?? []} streak={state.data?.streak ?? 0} />
            )}
          </>
        )}
      </main>

      <nav
        aria-label="Main tabs"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[var(--surface)] pb-safe"
      >
        <div className="mx-auto grid max-w-3xl grid-cols-7">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-label={t.full}
              aria-current={tab === t.id ? "page" : undefined}
              onClick={() => setTab(t.id)}
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
                tab === t.id ? "text-[var(--accent-deep)]" : "text-[var(--dim)]"
              }`}
            >
              <span
                aria-hidden
                className={`h-1.5 w-1.5 rounded-full ${tab === t.id ? "bg-[var(--accent)]" : "bg-transparent"}`}
              />
              {t.short}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

// ---------------- Today ----------------

function TodayTab(props: {
  today: string;
  day: DayState;
  streak: number;
  onToggle: (itemId: string, done: boolean) => void;
  onOpenExercise: (id: string) => void;
  onRemoveAdded: (id: string) => void;
  rating: number | null;
  onRate: (r: number) => void;
  goTraditions: () => void;
  goMap: () => void;
}) {
  const [urgeOpen, setUrgeOpen] = useState(false);
  const baseItems = CHECKLIST.flatMap((g) => g.items);
  const addedExercises = props.day.added
    .map((id) => exerciseById(id))
    .filter((e): e is Exercise => !!e);
  const totalCount = baseItems.length + addedExercises.length;
  const doneCount =
    baseItems.filter((i) => props.day.completed.includes(i.id)).length +
    addedExercises.filter((e) => props.day.completed.includes(`ex-${e.id}`)).length;
  const pct = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);
  const ring = 2 * Math.PI * 26;

  const teaching = useMemo(() => {
    const start = new Date(new Date().getFullYear(), 0, 0);
    const doy = Math.floor((Date.now() - start.getTime()) / 86400000);
    return TEACHINGS[doy % TEACHINGS.length] ?? TEACHINGS[0]!;
  }, []);

  const checkRow = (id: string, label: string, detail?: string, exerciseId?: string) => {
    const done = props.day.completed.includes(id);
    return (
      <li key={id} className="flex items-stretch gap-1 py-1">
        <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-[var(--surface-warm)]">
          <input
            type="checkbox"
            checked={done}
            onChange={(e) => props.onToggle(id, e.target.checked)}
            aria-label={label}
            className="h-6 w-6 shrink-0 accent-[#d97706]"
          />
          <span className={done ? "text-[var(--dim)] line-through" : ""}>
            <span className="block text-base">{label}</span>
            {detail && <span className="block text-sm text-[var(--dim)] no-underline">{detail}</span>}
          </span>
        </label>
        {exerciseId && (
          <button
            type="button"
            aria-label={`Open ${label} practice`}
            onClick={() => props.onOpenExercise(exerciseId)}
            className="shrink-0 self-center rounded-full border border-[var(--border)] px-3 text-sm text-[var(--accent-deep)]"
          >
            Practice →
          </button>
        )}
      </li>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[var(--dim)]">{prettyDate(props.today)}</p>
          <h1 className="font-display text-3xl font-semibold leading-tight">
            Energy ko upar le chalo
          </h1>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Welcome — aaj ka din pehle se set hai. Bas ek-ek karke tick karo.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center">
          <div className="relative h-16 w-16">
            <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
              <circle cx="32" cy="32" r="26" fill="none" stroke="var(--border)" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={ring}
                strokeDashoffset={ring - (ring * pct) / 100}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
              {doneCount}/{totalCount}
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--dim)]">
            🔥 {props.streak} day streak
          </p>
        </div>
      </div>

      {/* Urge Protocol — always at the very top, 1 tap */}
      <section
        aria-label="Urge Protocol"
        className="mt-4 overflow-hidden rounded-2xl border-2 border-[var(--accent)] bg-[var(--surface)]"
      >
        <button
          type="button"
          aria-expanded={urgeOpen}
          onClick={() => setUrgeOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-3 bg-[var(--accent)] px-4 py-3 text-left text-white"
        >
          <span>
            <span className="block font-display text-xl font-semibold">⚡ Urge Protocol</span>
            <span className="block text-sm opacity-90">Energy spike ho to abhi ye karo</span>
          </span>
          <span aria-hidden className="text-2xl">{urgeOpen ? "−" : "+"}</span>
        </button>
        {urgeOpen && (
          <ol className="space-y-3 px-4 py-4">
            {URGE_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-warm)] font-display font-semibold text-[var(--accent-deep)]">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-medium">{s.title}</span>
                  <span className="block text-sm text-[var(--dim)]">{s.detail}</span>
                </span>
              </li>
            ))}
            <li className="text-xs text-[var(--dim)]">
              Label: modern practical tool (urge-surfing / cold calming) — koi ancient teaching nahi.
            </li>
          </ol>
        )}
      </section>

      {/* Checklist */}
      <div className="mt-6 space-y-5">
        {CHECKLIST.map((group) => (
          <section key={group.group} aria-label={`${group.group} checklist`}>
            <h2 className="font-display text-lg font-semibold text-[var(--accent-deep)]">
              {group.group}
            </h2>
            <ul className="mt-1 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1">
              {group.items.map((item) =>
                checkRow(item.id, item.label, item.detail, item.exerciseId),
              )}
              {group.group === "Day" &&
                addedExercises.map((ex) => (
                  <li key={ex.id} className="flex items-center gap-1 py-1">
                    <div className="flex-1">
                      {checkRow(`ex-${ex.id}`, `${ex.name} (added)`, ex.duration, ex.id)}
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${ex.name} from today`}
                      onClick={() => props.onRemoveAdded(ex.id)}
                      className="shrink-0 rounded-full border border-[var(--border)] px-3 text-sm text-[var(--dim)]"
                    >
                      Remove
                    </button>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Teaching of the day */}
      <section aria-label="Teaching of the day" className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-deep)]">
          Aaj ki seekh
        </p>
        <p className="mt-2 font-display text-lg leading-relaxed">
          {teaching.quote ? `“${teaching.text}”` : teaching.text}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Chip label={teaching.label} />
          <span className="text-sm text-[var(--dim)]">{teaching.source}</span>
          <button
            type="button"
            onClick={props.goTraditions}
            className="ml-auto text-sm font-medium text-[var(--accent-deep)] underline"
          >
            Poora padho → Traditions
          </button>
        </div>
      </section>

      {/* Mini energy map strip */}
      <button
        type="button"
        onClick={props.goMap}
        aria-label="Open Energy Map"
        className="mt-4 flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
      >
        <span className="flex items-end gap-1.5" aria-hidden>
          {[...CHAKRAS].reverse().map((c) => (
            <span
              key={c.id}
              className="w-3 rounded-t"
              style={{ backgroundColor: c.color, height: `${10 + CHAKRAS.indexOf(c) * 4}px` }}
            />
          ))}
        </span>
        <span className="text-left">
          <span className="block font-display font-semibold">Energy Map</span>
          <span className="block text-sm text-[var(--dim)]">Root se Crown tak — upar ka raasta</span>
        </span>
        <span aria-hidden className="text-[var(--dim)]">→</span>
      </button>

      {/* Evening energy rating */}
      <section aria-label="Energy rating" className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <h2 className="font-display text-lg font-semibold">Aaj ki energy — 1 se 10</h2>
        <p className="text-sm text-[var(--dim)]">Shaam ko ek tap me rate karo. Ye Progress me save hota hai.</p>
        <div className="mt-3 grid grid-cols-10 gap-1.5" role="radiogroup" aria-label="Energy level 1 to 10">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={props.rating === n}
              aria-label={`Energy ${n}`}
              onClick={() => props.onRate(n)}
              className={`min-h-11 rounded-lg border text-base font-semibold ${
                props.rating === n
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-[var(--surface-warm)]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        {props.rating != null && (
          <p className="mt-2 text-sm text-[var(--dim)]">Saved: aaj ki energy {props.rating}/10 ✓</p>
        )}
      </section>

      <DisclaimerLine />
    </div>
  );
}

// ---------------- Exercises ----------------

function ExercisesTab(props: {
  openId: string | null;
  setOpenId: (id: string | null) => void;
  addedToday: string[];
  onAdd: (id: string) => void;
}) {
  const [group, setGroup] = useState<(typeof EXERCISE_GROUPS)[number]>("All");
  const list = EXERCISES.filter((e) => group === "All" || e.group === group);
  const openRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (props.openId) {
      const ex = exerciseById(props.openId);
      if (ex) setGroup("All");
      setTimeout(() => openRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  }, [props.openId]);

  return (
    <div>
      <SectionTitle>Exercises</SectionTitle>
      <p className="mt-1 text-[var(--dim)]">
        Har practice ke steps se PEHLE uski safety note padho. ⚠ wala badge = safety note zaroor dekho.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter exercises by type">
        {EXERCISE_GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${
              group === g
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        {list.map((ex) => {
          const isOpen = props.openId === ex.id;
          return (
            <article
              key={ex.id}
              ref={isOpen ? openRef : undefined}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`${ex.name} details`}
                onClick={() => props.setOpenId(isOpen ? null : ex.id)}
                className="w-full px-4 py-3 text-left"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-semibold">{ex.name}</span>
                  {ex.safety && (
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-800">
                      ⚠ Safety note
                    </span>
                  )}
                  {ex.descriptionOnly && (
                    <span className="rounded-full bg-stone-200 px-2 py-0.5 text-xs font-semibold text-stone-800">
                      Sirf padho — bina guide ke practice nahi
                    </span>
                  )}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--dim)]">
                  <span>⏱ {ex.duration}</span>
                  <span>🕐 {ex.bestTime}</span>
                  <span>{ex.level}</span>
                  <Chip label={ex.label} />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border)] px-4 py-4">
                  {ex.safety && (
                    <div
                      role="note"
                      className="mb-4 rounded-xl border border-red-300 bg-red-50 p-3 text-base leading-relaxed text-red-900"
                    >
                      <strong>⚠ Safety pehle:</strong> {ex.safety}
                    </div>
                  )}
                  <p className="text-base leading-relaxed">{ex.what}</p>
                  <p className="mt-2 text-sm text-[var(--dim)]">Source: {ex.source}</p>

                  {!ex.descriptionOnly && ex.steps.length > 0 && (
                    <>
                      <h3 className="mt-4 font-display font-semibold">Steps</h3>
                      <ol className="mt-2 space-y-2">
                        {ex.steps.map((s, i) => (
                          <li key={i} className="flex gap-3 text-base leading-relaxed">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--surface-warm)] font-display text-sm font-semibold text-[var(--accent-deep)]">
                              {i + 1}
                            </span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ol>
                    </>
                  )}

                  {ex.timer && (
                    <div className="mt-4">
                      <PracticeTimer minutes={ex.minutes} />
                    </div>
                  )}

                  {!ex.descriptionOnly && (
                    <button
                      type="button"
                      disabled={props.addedToday.includes(ex.id)}
                      onClick={() => props.onAdd(ex.id)}
                      className="mt-4 w-full rounded-full bg-[var(--accent)] py-2.5 font-medium text-white disabled:bg-[var(--border)] disabled:text-[var(--dim)]"
                    >
                      {props.addedToday.includes(ex.id) ? "Aaj ke liye added ✓" : "＋ Add to Today"}
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
      <DisclaimerLine />
    </div>
  );
}

// ---------------- Rules & Habits ----------------

function RulesTab(props: {
  completed: string[];
  onToggle: (itemId: string, done: boolean) => void;
}) {
  const [sunrise, setSunrise] = useState<string>(() => {
    try {
      return localStorage.getItem("ue-sunrise") ?? "";
    } catch {
      return "";
    }
  });
  const [urgeOpen, setUrgeOpen] = useState(false);

  const wakeTime = useMemo(() => {
    if (!/^\d{2}:\d{2}$/.test(sunrise)) return null;
    const [h = 0, m = 0] = sunrise.split(":").map(Number);
    let mins = h * 60 + m - 96;
    if (mins < 0) mins += 24 * 60;
    const hh = String(Math.floor(mins / 60)).padStart(2, "0");
    const mm = String(mins % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }, [sunrise]);

  return (
    <div>
      <SectionTitle>Rules & Habits</SectionTitle>
      <p className="mt-1 text-[var(--dim)]">Roz ka code — har rule ke saath: kab, kya, aur kisne kaha.</p>

      {/* Brahma Muhurta dynamic card */}
      <section className="mt-4 rounded-2xl border-2 border-[var(--accent)] bg-[var(--surface-warm)] p-4" aria-label="Brahma Muhurta calculator">
        <h3 className="font-display text-lg font-semibold">🌅 Brahma Muhurta — aaj ka hisaab</h3>
        <p className="mt-1 text-base">
          Brahma Muhurta = suraj ugne se <strong>~96 minute pehle</strong> shuru hone wala 48-minute
          window. Ye fixed 3 AM NAHI hai — sunrise ke saath roz badalta hai.{" "}
          <span className="text-[var(--dim)]">(Ashtanga Hridayam, Sutrasthana 2.1)</span>
        </p>
        <label className="mt-3 block text-sm font-medium" htmlFor="sunrise-input">
          Aaj tumhare sheher me sunrise kab hai?
        </label>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <input
            id="sunrise-input"
            type="time"
            aria-label="Aaj ka sunrise time"
            value={sunrise}
            onChange={(e) => {
              setSunrise(e.target.value);
              try {
                localStorage.setItem("ue-sunrise", e.target.value);
              } catch {
                /* optional */
              }
            }}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
          />
          {wakeTime ? (
            <p className="text-base">
              → Aaj uthne ka time: <strong className="font-display text-xl">{wakeTime}</strong>{" "}
              <span className="text-[var(--dim)]">(sunrise − 96 min)</span>
            </p>
          ) : (
            <p className="text-sm text-[var(--dim)]">Sunrise daalo — uthne ka time yahin dikhega.</p>
          )}
        </div>
      </section>

      {/* Urge Protocol full steps */}
      <section className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]" aria-label="Urge Protocol full steps">
        <button
          type="button"
          aria-expanded={urgeOpen}
          onClick={() => setUrgeOpen((o) => !o)}
          className="flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <span className="font-display text-lg font-semibold">⚡ Urge Protocol — poore steps</span>
          <span aria-hidden>{urgeOpen ? "−" : "+"}</span>
        </button>
        {urgeOpen && (
          <ol className="space-y-3 border-t border-[var(--border)] px-4 py-4">
            {URGE_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-warm)] font-display font-semibold text-[var(--accent-deep)]">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-medium">{s.title}</span>
                  <span className="block text-sm text-[var(--dim)]">{s.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <div className="mt-4 space-y-3">
        {RULES.map((rule) => (
          <article key={rule.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-semibold">{rule.title}</h3>
              <Chip label={rule.label} />
            </div>
            <p className="mt-2 text-base">
              <strong>Kab:</strong> {rule.kab}
            </p>
            <p className="mt-1 text-base leading-relaxed">
              <strong>Kya:</strong> {rule.kya}
            </p>
            <p className="mt-2 text-sm text-[var(--dim)]">Kisne kaha: {rule.source}</p>
            {rule.checklistId && (
              <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 rounded-lg bg-[var(--surface-warm)] px-3 py-2">
                <input
                  type="checkbox"
                  checked={props.completed.includes(rule.checklistId)}
                  onChange={(e) => props.onToggle(rule.checklistId!, e.target.checked)}
                  aria-label={`${rule.title} — aaj kiya`}
                  className="h-6 w-6 accent-[#d97706]"
                />
                <span className="text-sm font-medium">Aaj kiya — Today se linked ✓</span>
              </label>
            )}
          </article>
        ))}
      </div>
      <DisclaimerLine />
    </div>
  );
}

// ---------------- Food ----------------

function FoodTab() {
  return (
    <div>
      <SectionTitle>Food — Khanpaan</SectionTitle>

      {/* Medication warning pinned at top */}
      <section
        role="alert"
        className="mt-4 rounded-2xl border-2 border-red-400 bg-red-50 p-4 text-red-900"
        aria-label="Medication warning"
      >
        <h3 className="font-display text-lg font-semibold">⚠ Dawa chal rahi ho to pehle doctor se poochho</h3>
        <p className="mt-1 text-base leading-relaxed">
          Ashwagandha aur shilajit jaise paramparik items dawaiyon ke saath interact kar sakte hain —
          khaaskar thyroid, BP aur diabetes ki dawa ke saath. Ye app koi dose ya brand recommend nahi
          karta.
        </p>
      </section>

      {/* Meal timeline */}
      <section aria-label="Meal timing timeline" className="mt-6">
        <h3 className="font-display text-lg font-semibold">Din ka khana — timeline</h3>
        <ol className="mt-3 space-y-0">
          {MEAL_TIMELINE.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
              {i < MEAL_TIMELINE.length - 1 && (
                <span aria-hidden className="absolute left-[13px] top-8 h-full w-0.5 bg-[var(--border)]" />
              )}
              <span
                aria-hidden
                className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-display text-sm font-bold text-white"
              >
                {i + 1}
              </span>
              <span>
                <span className="block font-medium">
                  {step.time} — {step.title}
                </span>
                <span className="block text-sm text-[var(--dim)]">{step.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Khao — vitality foods" className="mt-6">
        <h3 className="font-display text-xl font-semibold text-green-800">Khao — vitality / ojas</h3>
        <div className="mt-3 space-y-3">
          {FOOD_KHAO.map((item) => (
            <article key={item.name} className="rounded-2xl border border-green-200 bg-[var(--surface)] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-display text-lg font-semibold">{item.name}</h4>
                <Chip label={item.label} />
              </div>
              <p className="mt-1 text-base leading-relaxed">{item.why}</p>
              {item.warning && (
                <p className="mt-2 rounded-lg bg-red-50 p-2.5 text-sm leading-relaxed text-red-900">
                  ⚠ {item.warning}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Kam karo — foods to reduce" className="mt-6">
        <h3 className="font-display text-xl font-semibold text-stone-700">Kam karo / avoid</h3>
        <div className="mt-3 space-y-3">
          {FOOD_KAM.map((item) => (
            <article key={item.name} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-display text-lg font-semibold">{item.name}</h4>
                <Chip label={item.label} />
              </div>
              <p className="mt-1 text-base leading-relaxed">{item.why}</p>
            </article>
          ))}
        </div>
      </section>
      <DisclaimerLine />
    </div>
  );
}

// ---------------- Traditions ----------------

function TraditionsTab() {
  const [openId, setOpenId] = useState<string | null>(null);
  const groups = useMemo(() => {
    const order: string[] = [];
    for (const t of TRADITIONS) if (!order.includes(t.group)) order.push(t.group);
    return order;
  }, []);

  return (
    <div>
      <SectionTitle>Traditions — Masters kya kehte hain</SectionTitle>
      <p className="mt-1 text-[var(--dim)]">
        Har entry ek hi template me: Core teaching / Practice / Source. Jo verify nahi hua, woh
        summary likha hai — koi invented quote nahi.
      </p>
      {groups.map((g) => (
        <section key={g} aria-label={`${g} traditions`} className="mt-5">
          <h3 className="font-display text-lg font-semibold text-[var(--accent-deep)]">{g}</h3>
          <div className="mt-2 space-y-3">
            {TRADITIONS.filter((t) => t.group === g).map((t) => {
              const isOpen = openId === t.id;
              return (
                <article key={t.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${t.name} details`}
                    onClick={() => setOpenId(isOpen ? null : t.id)}
                    className="w-full px-4 py-3 text-left"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-lg font-semibold">{t.name}</span>
                      <Chip label={t.label} />
                    </span>
                    <span className="mt-0.5 block text-base text-[var(--dim)]">{t.oneLine}</span>
                  </button>
                  {isOpen && (
                    <div className="space-y-3 border-t border-[var(--border)] px-4 py-4 text-base leading-relaxed">
                      <p>
                        <strong className="font-display">Core teaching:</strong> {t.core}
                      </p>
                      {t.quote && (
                        <blockquote className="rounded-xl bg-[var(--surface-warm)] p-3">
                          <p className="font-display italic">“{t.quote.text}”</p>
                          <p className="mt-1 text-xs text-[var(--dim)]">{t.quote.note}</p>
                        </blockquote>
                      )}
                      <p>
                        <strong className="font-display">Practice it gives:</strong> {t.practice}
                      </p>
                      <p className="text-sm text-[var(--dim)]">
                        <strong>Source:</strong> {t.source}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
      <DisclaimerLine />
    </div>
  );
}

// ---------------- Energy Map ----------------

function MapTab(props: { onOpenExercise: (id: string) => void }) {
  const [selected, setSelected] = useState<string>("sacral");
  const chakra = CHAKRAS.find((c) => c.id === selected) ?? CHAKRAS[1]!;

  return (
    <div>
      <SectionTitle>Energy Map</SectionTitle>
      <p className="mt-1 text-[var(--dim)]">
        Neeche Root, upar Crown. Kisi level par tap karo — kya atka hai, kya karega upar.
      </p>

      <div className="mt-4 flex gap-4">
        {/* Vertical diagram */}
        <div
          className="flex flex-col-reverse items-center gap-2 py-2"
          role="group"
          aria-label="Chakra levels, root at bottom to crown at top"
        >
          {CHAKRAS.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-label={`${c.name} — ${c.sanskrit}`}
              aria-pressed={selected === c.id}
              onClick={() => setSelected(c.id)}
              className={`flex h-14 w-14 items-center justify-center rounded-full border-4 text-white shadow ${
                selected === c.id ? "scale-110 border-[var(--text)]" : "border-transparent"
              }`}
              style={{ backgroundColor: c.color }}
            >
              <span aria-hidden className="font-display text-lg font-bold">
                {c.name.slice(0, 1)}
              </span>
            </button>
          ))}
          <span aria-hidden className="font-display text-xl text-[var(--accent)]">↑</span>
        </div>

        {/* Detail panel */}
        <div className="min-w-0 flex-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <h3 className="font-display text-xl font-semibold" style={{ color: chakra.color }}>
            {chakra.name} · {chakra.sanskrit}
          </h3>
          <p className="mt-3 text-base leading-relaxed">
            <strong>Stuck ho to:</strong> {chakra.stuck}
          </p>
          <p className="mt-2 text-base leading-relaxed">
            <strong>Upar le jaane ke liye:</strong> {chakra.move}
          </p>
          <h4 className="mt-4 font-display font-semibold">Matching exercises</h4>
          <div className="mt-2 space-y-2">
            {chakra.exerciseIds.map((id) => {
              const ex = exerciseById(id);
              if (!ex) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => props.onOpenExercise(id)}
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-warm)] px-3 py-2.5 text-left"
                >
                  <span>
                    <span className="block font-medium">{ex.name}</span>
                    <span className="block text-sm text-[var(--dim)]">
                      {ex.duration} · {ex.level}
                      {ex.descriptionOnly ? " · Sirf padho" : ""}
                    </span>
                  </span>
                  <span aria-hidden>→</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden>
        {CHAKRAS.map((c) => (
          <span key={c.id} className="rounded-full px-2 py-0.5 text-xs text-white" style={{ backgroundColor: c.color }}>
            {c.name}
          </span>
        ))}
      </div>

      {/* Honesty box */}
      <section
        aria-label="Modern research honesty box"
        className="mt-6 rounded-2xl border-2 border-[var(--indigo)] bg-[var(--surface)] p-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold">Modern research kya kehta hai</h3>
          <Chip label="Modern research" />
        </div>
        <p className="mt-2 font-display text-base italic leading-relaxed">
          “Exercise, neend aur regularity — ye modern research se proven hain. Retention aur
          transmutation ke bade claims traditional teachings hain — hazaron saal se maane gaye, lab
          me proven nahi. Dono ko apni sahi jagah rakho.”
        </p>
        <h4 className="mt-4 font-semibold text-green-800">Research support karta hai:</h4>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-base leading-relaxed">
          {HONESTY_SUPPORTED.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <h4 className="mt-4 font-semibold text-stone-700">Research support NAHI karta:</h4>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-base leading-relaxed">
          {HONESTY_NOT_SUPPORTED.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-[var(--dim)]">
          Ojas, jing, kundalini aur chakras traditional subtle-body frameworks hain — is app me woh
          parampara ke roop me pesh hain, lab facts ke roop me kabhi nahi.
        </p>
      </section>
      <DisclaimerLine />
    </div>
  );
}

// ---------------- Progress ----------------

function ProgressTab(props: { days: DayState[]; streak: number }) {
  const today = todayStr();
  const baseTotal = CHECKLIST.flatMap((g) => g.items).length;

  const chartData = useMemo(() => {
    const out: { date: string; label: string; rating: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const ds = shiftDateStr(today, -i);
      const d = props.days.find((x) => x.date === ds);
      if (d?.energyRating != null) {
        out.push({
          date: ds,
          label: new Date(`${ds}T00:00:00`).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          }),
          rating: d.energyRating,
        });
      }
    }
    return out;
  }, [props.days, today]);

  const monthCells = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = (first.getDay() + 6) % 7; // Monday start
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: ({ ds: string; dayNum: number } | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ ds: dateStr(new Date(year, month, d)), dayNum: d });
    }
    return {
      cells,
      title: now.toLocaleDateString("en-IN", { month: "long", year: "numeric" }),
    };
  }, []);

  const activeDays = props.days.filter((d) => d.completed.length > 0).length;

  return (
    <div>
      <SectionTitle>Progress</SectionTitle>

      <section className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-5 text-center" aria-label="Streak">
        <p className="font-display text-6xl font-bold text-[var(--accent-deep)]">{props.streak}</p>
        <p className="mt-1 text-base">day streak 🔥</p>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Kul {activeDays} active din record me. Ek din choota to koi baat nahi — kal phir shuru,
          bina guilt ke.
        </p>
      </section>

      <section aria-label="Month calendar" className="mt-6">
        <h3 className="font-display text-lg font-semibold">{monthCells.title}</h3>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-[var(--dim)]">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d} className="py-1 font-medium">{d}</span>
          ))}
          {monthCells.cells.map((cell, i) => {
            if (!cell) return <span key={`blank-${i}`} />;
            const dayData = props.days.find((x) => x.date === cell.ds);
            const total = baseTotal + (dayData?.added.length ?? 0);
            const done = dayData?.completed.length ?? 0;
            const frac = total > 0 ? done / total : 0;
            const isToday = cell.ds === today;
            return (
              <div
                key={cell.ds}
                aria-label={`${cell.ds}: ${done} of ${total} done`}
                className={`flex aspect-square flex-col items-center justify-center rounded-lg border text-sm ${
                  isToday ? "border-[var(--accent)] font-bold" : "border-transparent"
                }`}
                style={{
                  backgroundColor:
                    done === 0
                      ? "var(--surface)"
                      : `rgba(217, 119, 6, ${0.15 + frac * 0.65})`,
                  color: frac > 0.55 ? "#fff" : "var(--text)",
                }}
              >
                <span>{cell.dayNum}</span>
                {dayData?.energyRating != null && (
                  <span className="text-[10px] leading-none">⚡{dayData.energyRating}</span>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          Halka rang = kuch items done, gehra = zyada done. Khaali din neutral hai — koi laal nishaani
          nahi.
        </p>
      </section>

      <section aria-label="Energy rating chart" className="mt-6">
        <h3 className="font-display text-lg font-semibold">Energy rating — pichhle 30 din</h3>
        {chartData.length === 0 ? (
          <p className="mt-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--dim)]">
            Abhi koi rating nahi hai. Today tab ke neeche shaam ko 1–10 rate karo — chart yahan
            banega.
          </p>
        ) : (
          <div className="mt-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top: 8, right: 12, bottom: 0, left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} minTickGap={24} />
                <YAxis domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value) => [`${value}/10`, "Energy"]}
                  labelFormatter={(label) => `Date: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="rating"
                  stroke="#d97706"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: "#d97706" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
      <DisclaimerLine />
    </div>
  );
}
