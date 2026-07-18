"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/** App-level wrapper: honors the OS prefers-reduced-motion setting globally. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

type MotionWrapperProps = {
  children: ReactNode;
  className?: string;
};

/** Fades and slides content up when it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: MotionWrapperProps & { delay?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE, delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Container that reveals its StaggerItem children one after another on scroll. */
export function Stagger({ children, className }: MotionWrapperProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Child of Stagger; inherits the parent's reveal timing. */
export function StaggerItem({ children, className }: MotionWrapperProps) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}

/** Smooth lift-and-scale feedback for interactive elements. */
export function Hover({ children, className }: MotionWrapperProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}
