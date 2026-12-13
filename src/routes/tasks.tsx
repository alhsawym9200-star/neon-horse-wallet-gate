import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Timer } from "@/components/flint/SamuraiIcons";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { missionVisit } from "@/lib/task-visits.functions";
import { getWebApp } from "@/lib/telegram";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FlintShell } from "@/components/flint/FlintShell";
import { Chip, FlintKicker } from "@/components/flint/primitives";
import { FLINT_CAST, FLINT_CHARACTERS, FLINT_COIN } from "@/lib/flint-characters";
import { useMining } from "@/hooks/use-mining";
import { COIN_SYMBOL, TASK_REWARD_FLNT } from "@/lib/mining";
import { type GramTask } from "@/lib/tasks";
import { useTasks } from "@/hooks/use-tasks";
import { haptic, openTelegramLink } from "@/lib/telegram";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Missions — Neon Horse" },
      { name: "description", content: "Complete partner and community missions to earn NEIGH." },
      { property: "og:title", content: "Missions — Neon Horse" },
      { property: "og:description", content: "Complete partner and community missions to earn NEIGH." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  const reward = TASK_REWARD_FLNT;
  const { state, ready, completeTaskReward } = useMining();
  const { tasks } = useTasks();
  const hydrated = useHydrated();
  const TASKS = hydrated ? tasks : [];
  // Mirrored query data can differ between SSR and the first browser render.
  // Keep completion markers at the server default until the client is ready.
  const completedTasks = ready ? state.completedTasks : [];
  const completedCount = TASKS.filter((t) => completedTasks.includes(t.id)).length;
  const left = TASKS.filter((t) => !completedTasks.includes(t.id)).length;

  return (
    <FlintShell>
      <section className="flint-poster samurai-missions-head p-5" data-flint-enter>
        <img src={FLINT_CHARACTERS.eclipse.url} alt={FLINT_CHARACTERS.eclipse.alt} className="h-32 w-24 shrink-0 object-contain" />
        <div className="min-w-0">
          <FlintKicker>NEON HORSE / MISSIONS</FlintKicker>
          <h1 className="flint-title mt-2 text-4xl">Your next<br />mission.</h1>
          <p className="mt-2 text-xs opacity-85">
            {TASKS.length === 0 ? "Missions are loading…" : left === 0 ? "All missions completed" : `${left} open · ${reward} ${COIN_SYMBOL} per mission`}
          </p>
        </div>
      </section>

      {/* Progress as stamps, not a checklist bar. */}
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3" data-flint-enter>
        <div className="flint-stamp-row">
          {TASKS.map((task, i) => {
            const done = completedTasks.includes(task.id);
            return (
              <span key={task.id} className={`flint-stamp ${done ? "flint-stamp-done" : ""}`} aria-label={done ? `${task.title} done` : task.title}>
                {done ? <BadgeCheck className="size-4" /> : i + 1}
              </span>
            );
          })}
        </div>
        <Chip tone={completedCount === TASKS.length && TASKS.length > 0 ? "green" : "plain"}>
          {completedCount} / {TASKS.length} done
        </Chip>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">Bot missions: Open → Verify → Claim once. Verify checks the recorded opening, not messages sent inside another bot.</p>
      <ul className="mt-4 grid gap-3" data-flint-enter>
        {TASKS.map((task, index) => (
          <QuestCard
            key={task.id}
            task={task}
            reward={reward}
            character={FLINT_CAST[index % FLINT_CAST.length] ?? 'hero'}
            done={completedTasks.includes(task.id)}
            onComplete={() => completeTaskReward(task.id, reward)}
          />
        ))}
      </ul>
    </FlintShell>
  );
}

type Phase = "idle" | "opened" | "checking" | "ready";

function QuestCard({
  task,
  reward,
  character,
  done,
  onComplete,
}: {
  task: GramTask;
  reward: number;
  character: keyof typeof FLINT_CHARACTERS;
  done: boolean;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const visit = useServerFn(missionVisit);
  const visitMutation = useMutation({
    mutationFn: (action: "open" | "verify") => visit({ data: { initData: getWebApp()?.initData ?? "", taskId: task.id, action } }),
    onSuccess: (result, action) => setPhase(result.verified ? "ready" : action === "open" ? "opened" : "idle"),
    onError: () => toast.error("Open the bot and wait a few seconds, then try Verify again."),
  });

  useEffect(() => {
    if (phase !== "checking" || task.kind === "app") return;
    const id = setTimeout(() => setPhase("ready"), 6000);
    return () => clearTimeout(id);
  }, [phase, task.kind]);

  const onClick = () => {
    haptic("light");
    if (done) return;
    if (phase === "ready") {
      onComplete();
      haptic("heavy");
      return;
    }
    if (task.kind === "app") {
      if (phase === "opened") { visitMutation.mutate("verify"); return; }
      openTelegramLink(task.url);
      visitMutation.mutate("open");
      return;
    }
    openTelegramLink(task.url);
    setPhase("checking");
  };

  const art = FLINT_CHARACTERS[character];

  return (
    <li className={`flint-card flint-quest ${done ? "opacity-70" : ""}`}>
      <img src={art.url} alt={art.alt} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="break-words font-display text-base font-bold">{task.title}</p>
          {done && <BadgeCheck className="h-4 w-4 shrink-0 text-success" />}
        </div>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{task.handle}</p>
        <div className="mt-2">
          <Chip tone="gold">
            <img src={FLINT_COIN.url} alt="" className="h-3 w-3 rounded-full object-cover" />
            +{reward} {COIN_SYMBOL}
          </Chip>
        </div>
      </div>
      <Button
        type="button"
        onClick={onClick}
        disabled={done || phase === "checking" || visitMutation.isPending || reward <= 0}
        className={
          done
            ? "h-10 shrink-0 rounded-xl border border-success/30 bg-success/15 px-3.5 text-xs font-bold text-success shadow-none"
            : "h-10 shrink-0 rounded-xl bg-primary px-4 font-display text-xs font-bold text-primary-foreground shadow-none"
        }
        data-ready={phase === "ready" && !done}
      >
        {done ? <><BadgeCheck className="h-3.5 w-3.5" /> Done</> : visitMutation.isPending ? "Checking…" : phase === "opened" ? "Verify" : phase === "checking" ? <><Timer className="h-3.5 w-3.5 animate-pulse" /> Checking</> : phase === "ready" ? "Claim" : <>Open <ArrowRight className="h-3.5 w-3.5" /></>}
      </Button>
    </li>
  );
}
