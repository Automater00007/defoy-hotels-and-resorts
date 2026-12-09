"use client";

import Link, { type LinkProps } from "next/link";
import {
  useContext,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { TransitionContext } from "./TransitionContext";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  LinkProps & {
    children?: ReactNode;
    "data-int"?: string;
  };

/** Internal links play the same curtain transition as the original prototype. */
export default function TLink({ href, onClick, children, ...rest }: Props) {
  const navigate = useContext(TransitionContext);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (typeof href === "string" && href.startsWith("/")) {
      event.preventDefault();
      navigate(href);
    }
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
