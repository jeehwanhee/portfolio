"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

interface ScrollLinkProps {
  targetId: string;
  className?: string;
  children: ReactNode;
}

/** 주소창에 #을 남기지 않고 메인 페이지의 섹션으로 이동하는 링크 */
export function ScrollLink({ targetId, className, children }: ScrollLinkProps) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return; // 다른 페이지에서는 /#id 로 이동한 뒤 HashCleaner가 정리
    event.preventDefault();
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <Link href={`/#${targetId}`} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
