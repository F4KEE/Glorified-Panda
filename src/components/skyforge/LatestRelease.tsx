"use client";

import { useEffect, useState } from "react";
import { releasesRepo } from "@/config/skyforge";
import { formatDate } from "@/lib/format";

type Latest = { version: string; date: string | null; notes: string; url: string };

/**
 * The newest Skyforge release, read in the visitor's browser from the public GitHub API
 * (no token): its version, date and release notes. If GitHub can't be reached, it shows
 * nothing and the page stays as it is.
 */
export function LatestRelease() {
  const [latest, setLatest] = useState<Latest | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/repos/${releasesRepo}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.tag_name !== "string") return;
        setLatest({
          version: data.tag_name.replace(/^v/i, ""),
          date: typeof data.published_at === "string" ? data.published_at.slice(0, 10) : null,
          notes: typeof data.body === "string" ? data.body.trim() : "",
          url: typeof data.html_url === "string" ? data.html_url : `https://github.com/${releasesRepo}/releases`,
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  if (!latest) return null;
  const lines = latest.notes
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*[-*]\s+/, "").trim())
    .filter((l) => l.length > 0)
    .slice(0, 8);

  return (
    <div className="w-full border-l border-cyan/30 pl-4" aria-live="polite">
      <p className="font-display text-[0.62rem] tracking-[0.3em] text-dim uppercase">Latest version</p>
      <p className="mt-1 font-display text-base font-semibold text-white">
        v{latest.version}
        {latest.date && <span className="ml-2 text-xs font-normal text-muted">{formatDate(latest.date)}</span>}
      </p>
      {lines.length > 0 && (
        <ul className="mt-2 space-y-1">
          {lines.map((l) => (
            <li key={l} className="text-xs leading-relaxed text-muted">
              {l}
            </li>
          ))}
        </ul>
      )}
      <a href={latest.url} rel="noopener" className="mt-2 inline-block text-xs text-cyan hover:underline">
        Full release notes
      </a>
    </div>
  );
}
