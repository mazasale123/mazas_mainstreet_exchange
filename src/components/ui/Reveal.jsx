import { motion } from "motion/react";

/**
 * Scroll-triggered reveal. Wraps children and fades/slides them in
 * once when they enter the viewport.
 *
 * props: as, delay, y, className, ...rest
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 28,
  className,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Staggered container — children using <RevealItem> animate in sequence.
 */
export function RevealGroup({ children, className, stagger = 0.08, ...rest }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const revealItemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function RevealItem({ children, as = "div", className, ...rest }) {
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      variants={revealItemVariants}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
