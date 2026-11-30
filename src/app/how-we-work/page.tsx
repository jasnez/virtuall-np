import type { Metadata } from "next";
import pageMetadata from "@/content/metadata.json";
import { buildPageMetadata } from "@/lib/metadata";
import HowWeWorkClient from "./HowWeWorkClient";

export const metadata: Metadata = buildPageMetadata({ ...pageMetadata.process, path: "/how-we-work" });

export default function HowWeWorkPage() {
  return <HowWeWorkClient />;
}
