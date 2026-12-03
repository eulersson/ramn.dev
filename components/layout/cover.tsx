// React
import { useEffect, useState } from "react";

// Third-Party
import { motion } from "motion/react";

// Project
import { toBool } from "@/lib";

export function Cover() {
  const [cross, setCross] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setCross(false);
    }, 900);
  }, []);

  const drawCircles = {
    hidden: { scale: 0 },
    visible: (i: number) => {
      const delay = 0.1 * i;
      return {
        scale: 1,
        transition: {
          scale: { delay, type: "spring" as const, siffness: 5, damping: 4 },
        },
      };
    },
  };

  const drawArrows = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => {
      const delay = 0.5 + 0.3 * i;
      return {
        pathLength: 1,
        opacity: 1,
        transition: {
          pathLength: { delay, duration: 0.4 },
          opacity: { delay, duration: 0.01 },
        },
      };
    },
  };

  if (toBool(process.env.NEXT_PUBLIC_PRINT_COMPONENT_RENDERING)) {
    console.log("[Cover] Rendering");
  }

  return (
    <>
      {/* Drawing of the initial cross, that will be replaced by 4 divs later on. It's not
          `fixed` because iOS Safari would extend its background around the viewport. */}
      {cross && (
        <div
          key="cross"
          data-intro
          className="bg-back border-2-fore absolute top-0 left-0 z-210 h-dvh w-full"
        >
          <motion.div
            className="w-ggpn bg-fore absolute top-0 left-[calc(50%-1px)]"
            initial={{ height: "0%" }}
            animate={{ height: "100%" }}
            transition={{ duration: 0.4, delay: 0.2 }}
          ></motion.div>
          <motion.div
            className="h-ggpn bg-fore absolute top-[calc(50%-1px)] left-0"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          ></motion.div>
        </div>
      )}
      {/* Logo animation. */}
      {!cross && (
        <motion.div
          key="cover-center"
          data-intro
          className="bg-back border-2-fore fixed inset-1/2 z-220 -m-[98px] h-[200px] w-[200px]"
          initial={{ scale: 0 }}
          animate={{
            scale: 1,
            transition: { type: "spring", stiffness: 200, damping: 10 },
          }}
          exit={{
            scale: [1, 1.4, 0],
            transition: { delay: 0.7, duration: 0.4 },
          }}
        >
          <motion.svg
            width="200"
            height="200"
            stroke="var(--col-fore)"
            strokeWidth="2"
            strokeLinecap="round"
            viewBox="0 0 200 200"
            initial="hidden"
            animate="visible"
          >
            {/* Arrow Top */}
            <motion.line
              key="1a"
              variants={drawArrows}
              custom={0}
              x1="100"
              y1="100"
              x2="100"
              y2="46"
            />
            <motion.line
              key="1b"
              variants={drawArrows}
              custom={0.5}
              x1="100"
              y1="46"
              x2="110"
              y2="55"
            />
            <motion.line
              key="1c"
              variants={drawArrows}
              custom={0.5}
              x1="100"
              y1="46"
              x2="90"
              y2="55"
            />

            {/* Arrow Bottom-Left */}
            <motion.line
              key="2a"
              variants={drawArrows}
              custom={1}
              x1="100"
              y1="100"
              x2="50"
              y2="135"
            />
            <motion.line
              key="2b"
              variants={drawArrows}
              custom={1.5}
              x1="50"
              y1="135"
              x2="52"
              y2="122"
            />
            <motion.line
              key="2c"
              variants={drawArrows}
              custom={1.5}
              x1="50"
              y1="135"
              x2="63"
              y2="138"
            />

            {/* Arrow Bottom-Right */}
            <motion.line
              key="3a"
              variants={drawArrows}
              custom={2}
              x1="100"
              y1="100"
              x2="150"
              y2="135"
            />
            <motion.line
              key="3b"
              variants={drawArrows}
              custom={2.5}
              x1="150"
              y1="135"
              x2="150"
              y2="123"
            />
            <motion.line
              key="3c"
              variants={drawArrows}
              custom={2.5}
              x1="150"
              y1="135"
              x2="138"
              y2="138"
            />

            <motion.circle
              key="c1"
              variants={drawCircles}
              custom={0}
              fill="var(--col-fore)"
              cx="80"
              cy="90"
              r="7"
            />
            <motion.circle
              key="c2"
              variants={drawCircles}
              custom={1}
              fill="var(--col-fore)"
              cx="100"
              cy="122"
              r="7"
            />
            {/* Circles */}
            <motion.circle
              key="c3"
              variants={drawCircles}
              custom={2}
              fill="var(--col-fore)"
              cx="120"
              cy="90"
              r="7"
            />
          </motion.svg>
        </motion.div>
      )}
      {/* The 4 divs that give the illusion that is the same cross we draw initially. */}
      {!cross &&
        [
          ["top-left", "left-0 top-0", "-100%", "-100%"],
          ["top-right", "top-0 right-0", "100%", "-100%"],
          ["bottom-left", "bottom-0 left-0", "-100%", "100%"],
          ["bottom-right", "bottom-0 right-0", "100%", "100%"],
        ].map(([name, classes, x, y, ease], i) => (
          <motion.div
            key={`cover-${name}`}
            className={`fixed ${classes} bg-back border-2-fore z-200 h-[calc(50%+1px)] w-[calc(50%+1px)]`}
            initial={{ x: 0, y: 0 }}
            exit={{ x, y }}
            transition={{
              delay: 1,
              duration: 0.8,
              ease: "backOut",
            }}
          ></motion.div>
        ))}
    </>
  );
}
