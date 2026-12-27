export const EASE = [0.22, 1, 0.36, 1] as const;

/** No opacity/offset on mount — prevents refresh flicker with whileInView + initial="hidden". */
export const fadeUp = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
} as const;

export const fadeIn = {
  hidden: { opacity: 1, scale: 1 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE } },
} as const;
