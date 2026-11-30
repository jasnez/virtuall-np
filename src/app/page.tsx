import type { Metadata } from "next";

import homepage from "@/content/homepage.json";
import pageMetadata from "@/content/metadata.json";
import { buildPageMetadata } from "@/lib/metadata";
import StructuredData from "@/components/StructuredData";
import { ClosingCta } from "@/components/home/ClosingCta";
import { HomeHero } from "@/components/home/HomeHero";
import { ProofLine } from "@/components/home/ProofLine";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { WhyTeamsChoose } from "@/components/home/WhyTeamsChoose";
import { WhyWorkWithUs } from "@/components/home/WhyWorkWithUs";

export const metadata: Metadata = buildPageMetadata({ ...pageMetadata.home, path: "/" });

export default function Home() {
  return (
    <>
      <StructuredData page="home" />
      <HomeHero />
      <ProofLine text={homepage.proofLine} />
      <WhatWeDo />
      <WhyTeamsChoose />
      <WhyWorkWithUs />
      <ClosingCta />
    </>
  );
}
