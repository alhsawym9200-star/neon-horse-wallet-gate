import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const requestWithdrawalReview = createServerFn({ method: "POST" })
  .inputValidator(z.object({ initData:z.string().min(1).max(16384), asset:z.enum(["NEIGH","GRAM"]), wallet:z.string().regex(/^[UE]Q[A-Za-z0-9_-]{46}$/) }))
  .handler(async ({ data }) => {
    const { telegramIdentity,readPlayer } = await import("./lumi-identity.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const user=await telegramIdentity(data.initData);
    const {state}=await readPlayer(user.id);
    const amount=data.asset === "GRAM" ? state.gram : state.coins;
    if (!(amount>0)) throw new Error("No balance to review.");
    const {data:existing}=await supabaseAdmin.from("lumi_withdrawal_reviews").select("id").eq("player_id",user.id).eq("asset",data.asset).eq("status","pending").maybeSingle();
    if (existing) return {requested:true};
    const {error}=await supabaseAdmin.from("lumi_withdrawal_reviews").insert({player_id:user.id,asset:data.asset,amount,wallet:data.wallet});
    if (error && error.code!=="23505") throw new Error("Could not save review request.");
    return {requested:true};
  });