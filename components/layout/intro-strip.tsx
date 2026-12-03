// Third-Party
import { HTMLMotionProps, motion } from "motion/react";

/**
 * Covers the part of the page that iOS Safari shows under the URL bar during the intro.
 * It's not `fixed` because Safari clips those elements at the URL bar.
 */
export function IntroStrip(props: HTMLMotionProps<"div">) {
  return (
    <motion.div
      data-intro
      className="bg-fore pointer-events-none absolute top-[100dvh] left-0 z-55 h-[200px] w-full"
      {...props}
    />
  );
}
