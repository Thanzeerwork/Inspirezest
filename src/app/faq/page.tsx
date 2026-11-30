import React from "react";
import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";
import FaqClient from "@/components/FaqClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQ | InspireZest Technologies",
  description:
    "Frequently asked questions about InspireZest Technologies web development, custom ERP, AI integrations, pricing lanes, and support.",
};

export default async function FaqPage() {
  const cms = await getCmsData();
  return <FaqClient faqs={cms.faqs} />;
}
