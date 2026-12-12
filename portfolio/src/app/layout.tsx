import type { Metadata } from "next";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProfile } from "@/lib/content";
import "./globals.css";

import { SITE_URL } from "@/lib/site";
const profile = getProfile();
const TITLE = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "vHApNzErbsg1U0Mq5LGIBKgB_7MD0YRMCtbAnwJ6Nb4" },
  title: { default: TITLE, template: `%s | ${profile.name}` },
  description: profile.intro,
  openGraph: {
    title: TITLE,
    description: profile.intro,
    url: SITE_URL,
    siteName: `${profile.name} 포트폴리오`,
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <SiteAnalytics />
      </body>
    </html>
  );
}
