// utils/motion.ts
import { Variants } from "framer-motion";

export const fadeIn = (
  direction: "up" | "down" | "left" | "right" | "" = "",
  type: "spring" | "tween" = "tween",
  delay: number = 0,
  duration: number = 0.75
): Variants => {
  let x = 0;
  let y = 0;

  switch (direction) {
    case "left":
      x = -100;
      break;
    case "right":
      x = 100;
      break;
    case "up":
      y = 100;
      break;
    case "down":
      y = -100;
      break;
    default:
      x = 0;
      y = 0;
  }

  return {
    hidden: {
      x,
      y,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type,
        delay,
        duration,
        ease: "easeOut",
      },
    },
  };
};
