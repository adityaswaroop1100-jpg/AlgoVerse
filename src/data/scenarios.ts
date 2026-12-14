import { SCENARIOS_PART_1 } from "./scenariosPart1";
import { SCENARIOS_PART_2 } from "./scenariosPart2";
import { SCENARIOS_PART_3 } from "./scenariosPart3";
import { hydrateScenario, type ScenarioItem } from "./scenariosTypes";

export type { ScenarioItem, ScenarioLevel } from "./scenariosTypes";

export const SCENARIOS: ScenarioItem[] = [
  ...SCENARIOS_PART_1,
  ...SCENARIOS_PART_2,
  ...SCENARIOS_PART_3,
].map(hydrateScenario);

export const SCENARIO_BY_ID: Record<number, ScenarioItem> = SCENARIOS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, ScenarioItem>
);

export const SCENARIO_BY_SLUG: Record<string, ScenarioItem> = SCENARIOS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<string, ScenarioItem>
);

export function getScenarioBySlugOrId(param: string): ScenarioItem | undefined {
  if (SCENARIO_BY_SLUG[param]) return SCENARIO_BY_SLUG[param];
  const asNum = Number(param);
  if (Number.isInteger(asNum) && SCENARIO_BY_ID[asNum]) {
    return SCENARIO_BY_ID[asNum];
  }
  return undefined;
}
