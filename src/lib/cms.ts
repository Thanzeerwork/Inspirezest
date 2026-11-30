import fs from "node:fs/promises";
import path from "node:path";
import {
  BLOG_POSTS,
  COMPANY,
  FAQS,
  PROJECTS,
  TESTIMONIALS,
  type BlogPost,
  type FaqItem,
  type ProjectItem,
} from "@/data/inspirezest";

import {
  DEFAULT_GALAXY_CONFIG,
  sanitizeGalaxyConfig,
  type GalaxyConfig,
} from "@/lib/galaxy-config";

export type EnquiryStatus = "New" | "In Progress" | "Converted" | "Archived";

export interface EnquiryItem {
  id: string;
  fname: string;
  lname: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export interface SiteSettings {
  email: string;
  phones: string[];
  whatsappUrl: string;
  indiaAddress: string;
  uaeAddress: string;
  tagline: string;
  subTagline: string;
}

export interface CmsData {
  enquiries: EnquiryItem[];
  projects: ProjectItem[];
  posts: BlogPost[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  settings: SiteSettings;
  galaxy: GalaxyConfig;
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function getSeedData(): CmsData {
  return {
    enquiries: [
      {
        id: "enq-seed-1",
        fname: "Rahul",
        lname: "Menon",
        email: "rahul@example.com",
        phone: "+91 98470 11223",
        service: "E-Commerce Development",
        message: "Looking to redesign our online spice storefront with Razorpay integration and mobile checkout.",
        status: "New",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: "enq-seed-2",
        fname: "Faisal",
        lname: "Al Mansoori",
        email: "faisal@uaebusiness.ae",
        phone: "+971 50 442 8891",
        service: "ERP Development",
        message: "Need a multi-branch inventory & invoicing ERP portal for our Abu Dhabi operations.",
        status: "In Progress",
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
    ],
    projects: PROJECTS,
    posts: BLOG_POSTS,
    faqs: FAQS,
    testimonials: TESTIMONIALS,
    settings: {
      email: COMPANY.email,
      phones: COMPANY.phones,
      whatsappUrl: COMPANY.whatsappUrl,
      indiaAddress: COMPANY.offices.india.address,
      uaeAddress: COMPANY.offices.uae.address,
      tagline: COMPANY.tagline,
      subTagline: COMPANY.subTagline,
    },
    galaxy: DEFAULT_GALAXY_CONFIG,
  };
}

let memoryStore: CmsData | null = null;

export async function getCmsData(): Promise<CmsData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CmsData>;
    const seed = getSeedData();
    const merged: CmsData = {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : seed.enquiries,
      projects: Array.isArray(parsed.projects) ? parsed.projects : seed.projects,
      posts: Array.isArray(parsed.posts) ? parsed.posts : seed.posts,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : seed.faqs,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : seed.testimonials,
      settings: parsed.settings ? { ...seed.settings, ...parsed.settings } : seed.settings,
      galaxy: sanitizeGalaxyConfig(parsed.galaxy, seed.galaxy),
    };
    memoryStore = merged;
    return merged;
  } catch {
    if (memoryStore) return memoryStore;
    const seed = getSeedData();
    memoryStore = seed;
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(STORE_PATH, JSON.stringify(seed, null, 2), "utf-8");
    } catch {
      // Read-only filesystem fallback uses memoryStore
    }
    return seed;
  }
}

export async function saveCmsData(next: CmsData): Promise<CmsData> {
  memoryStore = next;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(next, null, 2), "utf-8");
  } catch {
    // Ignore write failure on read-only hosts; memoryStore remains updated
  }
  return next;
}

export async function addEnquiry(
  payload: Omit<EnquiryItem, "id" | "status" | "createdAt">
): Promise<EnquiryItem> {
  const data = await getCmsData();
  const item: EnquiryItem = {
    ...payload,
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  await saveCmsData({
    ...data,
    enquiries: [item, ...data.enquiries],
  });
  return item;
}
