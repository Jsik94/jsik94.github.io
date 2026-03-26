"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

export function Giscus() {
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || ref.current.hasChildNodes()) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "Jsik94/jsik94.github.io");
    script.setAttribute("data-repo-id", "");           // GitHub에서 발급 후 채워야 함
    script.setAttribute("data-category", "Comments");
    script.setAttribute("data-category-id", "");       // GitHub에서 발급 후 채워야 함
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute("data-theme", resolvedTheme === "dark" ? "dark" : "light");
    script.setAttribute("data-lang", "ko");
    script.setAttribute("crossorigin", "anonymous");
    script.async = true;

    ref.current.appendChild(script);
  }, [resolvedTheme]);

  // 테마 변경 시 iframe에 메시지 전송
  useEffect(() => {
    const iframe = document.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
    if (!iframe) return;
    iframe.contentWindow?.postMessage(
      { giscus: { setConfig: { theme: resolvedTheme === "dark" ? "dark" : "light" } } },
      "https://giscus.app"
    );
  }, [resolvedTheme]);

  return <div ref={ref} className="mt-12 pt-8 border-t" />;
}
