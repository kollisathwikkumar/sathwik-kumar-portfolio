"use client";

import { Component as HeroHeader } from "@/components/ui/hero";

export function HeroSection() {
  return (
    <HeroHeader
      lines={["KOLLI", "SATHWIK", "KUMAR"]}
      scrollLabel="Scroll to explore"
      journeyLabel="Journey"
      journeyHref="#identity"
    />
  );
}
