import { describe, expect, it } from "vitest";
import { taskVisitReady } from "./task-verification";
import { completeTask, initialMiningState, TASK_REWARD_FLNT } from "./mining";

describe("bot mission verification", () => {
  it("requires a recorded opening and six seconds before Verify", () => {
    expect(taskVisitReady(null, 6000)).toBe(false);
    expect(taskVisitReady(new Date(0).toISOString(), 5999)).toBe(false);
    expect(taskVisitReady(new Date(0).toISOString(), 6000)).toBe(true);
  });
  it("grants the same 3 NEIGH reward once per independent bot mission", () => {
    const first = completeTask(initialMiningState(0), "open-stonemine", TASK_REWARD_FLNT);
    expect(first.coins).toBe(3);
    expect(completeTask(first, "open-stonemine", TASK_REWARD_FLNT).coins).toBe(3);
    expect(completeTask(first, "open-stallionbet", TASK_REWARD_FLNT).coins).toBe(6);
  });
});