"use client";

import { useEffect } from "react";

/** /#projects 처럼 해시가 붙은 채 들어오면 해당 섹션으로 스크롤한 뒤 주소에서 해시를 지웁니다. */
export function HashCleaner() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
      window.history.replaceState(window.history.state, "", window.location.pathname);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}
