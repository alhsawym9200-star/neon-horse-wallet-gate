import { telegramIdentity, readPlayer } from "./lumi-identity.server";
import { taskVisitReady } from "./task-verification";

export async function recordMissionVisit(data: { initData: string; taskId: string; action: "open" | "verify" }) {
  const user = await telegramIdentity(data.initData);
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: task } = await supabaseAdmin.from("lumi_tasks").select("id,kind,url").eq("id", data.taskId).maybeSingle();
  if (!task || task.kind !== "app") throw new Error("Bot mission is not available.");
  if ((await readPlayer(user.id)).state.completedTasks.includes(task.id)) return { verified: true, completed: true };
  if (data.action === "open") {
    const { error } = await supabaseAdmin.from("lumi_task_visits").upsert({ player_id: user.id, task_id: task.id }, { onConflict: "player_id,task_id", ignoreDuplicates: true });
    if (error) throw new Error("Could not record mission opening.");
    return { verified: false, completed: false };
  }
  const { data: visit } = await supabaseAdmin.from("lumi_task_visits").select("opened_at,verified_at").eq("player_id", user.id).eq("task_id", task.id).maybeSingle();
  if (!visit || !taskVisitReady(visit.opened_at, Date.now())) throw new Error("Open the bot and wait a few seconds before Verify.");
  const { error } = await supabaseAdmin.from("lumi_task_visits").update({ verified_at: new Date().toISOString() }).eq("player_id", user.id).eq("task_id", task.id);
  if (error) throw new Error("Could not verify mission opening.");
  return { verified: true, completed: false };
}