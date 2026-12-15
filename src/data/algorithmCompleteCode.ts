import { PART1_BASICS_CODE, type AlgoCodeBundle } from "./code/part1Basics";
import { PART2_GRAPHS_TREES_CODE } from "./code/part2GraphsTrees";
import { PART3_PARADIGMS_CODE } from "./code/part3Paradigms";

export const COMPLETE_ALGO_CODE: Record<string, AlgoCodeBundle> = {
  ...PART1_BASICS_CODE,
  ...PART2_GRAPHS_TREES_CODE,
  ...PART3_PARADIGMS_CODE,
};
