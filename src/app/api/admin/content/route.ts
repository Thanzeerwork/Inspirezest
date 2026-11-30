import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getCmsData, saveCmsData, type CmsData } from "@/lib/cms";
import { sanitizeGalaxyConfig } from "@/lib/galaxy-config";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const patch = (await req.json()) as Partial<CmsData>;
    const current = await getCmsData();

    const updated: CmsData = {
      enquiries: Array.isArray(patch.enquiries) ? patch.enquiries : current.enquiries,
      projects: Array.isArray(patch.projects) ? patch.projects : current.projects,
      posts: Array.isArray(patch.posts) ? patch.posts : current.posts,
      faqs: Array.isArray(patch.faqs) ? patch.faqs : current.faqs,
      testimonials: Array.isArray(patch.testimonials) ? patch.testimonials : current.testimonials,
      settings: patch.settings ? { ...current.settings, ...patch.settings } : current.settings,
      galaxy: patch.galaxy ? sanitizeGalaxyConfig(patch.galaxy, current.galaxy) : current.galaxy,
    };

    const saved = await saveCmsData(updated);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json({ error: "Failed to save CMS data." }, { status: 400 });
  }
}
