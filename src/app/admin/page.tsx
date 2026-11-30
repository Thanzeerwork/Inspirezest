import React from "react";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { getCmsData } from "@/lib/cms";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Portal | InspireZest Technologies",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const data = session ? await getCmsData() : null;

  return (
    <AdminDashboard
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.email || ""}
      initialData={data}
    />
  );
}
