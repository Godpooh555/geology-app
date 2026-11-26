"use client";
import { MotionConfig } from "framer-motion";

/** Honors the OS "reduce motion" setting for every Framer Motion animation below it. */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
