"use client";

import { createContext } from "react";

/** Navigate with the gradient curtain transition. */
export const TransitionContext = createContext<(href: string) => void>(() => {});
