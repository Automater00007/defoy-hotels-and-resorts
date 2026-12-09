"use client";

import dynamic from "next/dynamic";

const Studio = dynamic(() => import("./Studio"), {
  ssr: false,
  loading: () => <p style={{ padding: "20vh 5vw", fontFamily: "var(--in)" }}>Loading Studio…</p>,
});

export default function StudioLoader() {
  return <Studio />;
}
