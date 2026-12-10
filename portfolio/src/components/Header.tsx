import Link from "next/link";
import { getProfile } from "@/lib/content";
import { ScrollLink } from "./ScrollLink";

const NAV_ITEMS = [
  { label: "Projects", targetId: "projects" },
  { label: "Experience", targetId: "experience" },
  { label: "Activities", targetId: "activities" },
  { label: "Skills", targetId: "skills", isHiddenOnMobile: true },
  { label: "Contact", targetId: "contact" },
];

export function Header() {
  const profile = getProfile();
  return (
    <header className="sticky top-0 z-10 border-b border-line/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight">
          {profile.name}
        </Link>
        <nav className="flex gap-3 text-xs text-sub sm:gap-6 sm:text-sm">
          {NAV_ITEMS.map((item) => (
            <ScrollLink
              key={item.targetId}
              targetId={item.targetId}
              className={`transition-colors hover:text-ink ${item.isHiddenOnMobile ? "hidden sm:inline" : ""}`}
            >
              {item.label}
            </ScrollLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
