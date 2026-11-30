"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { LightboxProvider } from "../media/Lightbox";

/** Global client providers. `reducedMotion="user"` respects the OS setting everywhere. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>{children}</LightboxProvider>
    </MotionConfig>
  );
}
