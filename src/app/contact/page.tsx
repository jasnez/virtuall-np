import type { Metadata } from "next";
import { Suspense } from "react";
import pageMetadata from "@/content/metadata.json";
import { buildPageMetadata } from "@/lib/metadata";
import ContactClient from "./ContactClient";

export const metadata: Metadata = buildPageMetadata({ ...pageMetadata.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactClient />
    </Suspense>
  );
}
