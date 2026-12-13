import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { setResponseHeader } from "@tanstack/react-start/server";

export const missionVisit = createServerFn({ method: "POST" })
  .inputValidator(z.object({ initData: z.string().min(1).max(16384), taskId: z.string().min(1).max(80), action: z.enum(["open", "verify"]) }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const { recordMissionVisit } = await import("./task-visits.server");
    return recordMissionVisit(data);
  });