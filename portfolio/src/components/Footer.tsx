import { getProfile } from "@/lib/content";

export function Footer() {
  const profile = getProfile();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-faint">
        © 2026 {profile.nameEn}
      </div>
    </footer>
  );
}
