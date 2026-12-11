import { useLayoutEffect, type RefObject } from "react";
import { useMotionValue, useTransform, type MotionValue } from "motion/react";

// Style for a slide that covers the whole stage and shrinks into its place in the layout.
// cover: 1 — the slide covers the stage, 0 — it is in its place
export function useCoverSlide(
  stageRef: RefObject<HTMLElement | null>,
  slideRef: RefObject<HTMLElement | null>,
  cover: MotionValue<number>,
) {
  const coverX = useMotionValue(0);
  const coverY = useMotionValue(0);
  const coverScale = useMotionValue(1);

  const x = useTransform(() => coverX.get() * cover.get());
  const y = useTransform(() => coverY.get() * cover.get());
  const scale = useTransform(() => 1 + (coverScale.get() - 1) * cover.get());
  const borderRadius = useTransform(cover, [1, 0], [0, 4]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const slide = slideRef.current;
    if (!stage || !slide) return;

    const measure = () => {
      // offset* ignore transforms, so this is the slide's final place within the stage
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = slide;
      coverX.set(stage.clientWidth / 2 - (offsetLeft + offsetWidth / 2));
      coverY.set(stage.clientHeight / 2 - (offsetTop + offsetHeight / 2));
      coverScale.set(
        Math.max(
          stage.clientWidth / offsetWidth,
          stage.clientHeight / offsetHeight,
        ),
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(slide);
    return () => observer.disconnect();
  }, [stageRef, slideRef, coverX, coverY, coverScale]);

  return { x, y, scale, borderRadius };
}
