import type { RefObject } from "react";
import {
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HEADER_HEIGHT } from "@/lib/layout";

// Progress of a pinned block (see the pinned mixins): 0 when its stage sticks under the header, 1 when it leaves.
// isStatic — the user asked for reduced motion, the block shows its final state
export function usePinnedScroll(target: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target,
    offset: [`start ${HEADER_HEIGHT}px`, "end end"],
  });
  const reduceMotion = useReducedMotion();

  return { progress: scrollYProgress, isStatic: Boolean(reduceMotion) };
}

// Fades an element in and lifts it into place between two progress points
export function useReveal(
  progress: MotionValue<number>,
  [start, end]: [number, number],
) {
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [24, 0]);

  return { opacity, y };
}
