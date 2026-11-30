import React from "react";
import type { Metadata } from "next";
import { getCmsData } from "@/lib/cms";
import BlogClient from "@/components/BlogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog & Insights | InspireZest Technologies",
  description:
    "Engineering insights, AI automation guides, SEO strategies, and e-commerce playbooks from InspireZest Technologies.",
};

export default async function BlogPage() {
  const cms = await getCmsData();
  return <BlogClient posts={cms.posts} />;
}
