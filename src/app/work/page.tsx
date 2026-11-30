import React from "react";
import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";
import WorkClient from "@/components/WorkClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio | InspireZest Technologies",
  description:
    "Explore websites, e-commerce storefronts, healthcare portals, and brand identities engineered by InspireZest Technologies.",
};

export default async function WorkPage() {
  const cms = await getCmsData();
  return <WorkClient projects={cms.projects} />;
}
