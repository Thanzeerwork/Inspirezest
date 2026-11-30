import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";
import LiquidEngine from "@/components/LiquidEngine";
import PageLoader from "@/components/PageLoader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";
import { getCmsData } from "@/lib/cms";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rethink-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InspireZest Technologies | Web, Software, AI & Digital Studio",
  description:
    "InspireZest Technologies Pvt. Ltd. — Strategic web development, custom ERP software, mobile apps, AI integrations, branding & digital marketing in Kollam, Kerala and Abu Dhabi, UAE.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cms = await getCmsData();
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${rethinkSans.variable} antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('iz-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <PageLoader />
        <LiquidEngine initialGalaxy={cms.galaxy} />
        <Navbar />
        <main id="top" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingDock />
      </body>
    </html>
  );
}
