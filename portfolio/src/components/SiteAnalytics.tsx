"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// 내 브라우저 방문을 통계에서 빼기 위한 표시.
// ?notrack=1 로 한 번 접속하면 이 브라우저는 계속 제외되고, ?notrack=0 으로 해제된다.
const OPT_OUT_KEY = "analytics-opt-out";
const OPT_OUT_PARAM = "notrack";

function readOptOut(url: URL): boolean {
  try {
    const param = url.searchParams.get(OPT_OUT_PARAM);
    if (param === "1") localStorage.setItem(OPT_OUT_KEY, "1");
    if (param === "0") localStorage.removeItem(OPT_OUT_KEY);
    return localStorage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    // localStorage를 못 쓰는 환경(사파리 개인정보 보호 모드 등)에서는 평소대로 집계한다.
    return false;
  }
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  return readOptOut(new URL(event.url)) ? null : event;
}

export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
