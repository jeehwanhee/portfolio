import type { Profile } from "@/data/types";
import { SITE_URL } from "@/lib/site";

// 구글이 "지환희"와 "Jee Hwanhee"를 이 사이트의 주인으로 연결하도록 돕는 구조화 데이터.
export function PersonJsonLd({ profile }: { profile: Profile }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: [profile.nameEn, "jeehwanhee"],
    jobTitle: profile.role,
    description: profile.intro,
    url: SITE_URL,
    sameAs: profile.links
      .map((link) => link.href)
      .filter((href) => href.startsWith("https://")),
  };
  // JSON 안의 "<"를 이스케이프해 </script> 로 태그가 끊기지 않게 한다.
  const json = JSON.stringify(person).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
