import { Download, Hourglass } from "lucide-react";
import { isSkyforgeAvailable, release } from "@/config/skyforge";

type Props = {
  className?: string;
  /** Show version / size details under the label. */
  detailed?: boolean;
};

/**
 * The one place a Skyforge download is offered. When no published build URL is configured,
 * it renders a clear, non-clickable "Coming Soon" state instead of a link.
 */
export function DownloadButton({ className = "", detailed = false }: Props) {
  if (!isSkyforgeAvailable || !release.downloadUrl) {
    return (
      <div
        role="status"
        className={`relative inline-flex items-center gap-4 chamfer-sm bg-white/[0.03] px-6 py-3.5 ring-1 ring-inset ring-white/12 sm:px-7 sm:py-4 ${className}`}
      >
        <Hourglass aria-hidden className="h-5 w-5 shrink-0 text-cyan" />
        <span className="flex flex-col text-left">
          <span className="font-display text-[0.8rem] font-bold tracking-[0.2em] text-white uppercase">Download Skyforge — Coming Soon</span>
          {detailed && <span className="mt-1 text-xs text-muted">The Windows build will be published here. No download is available yet.</span>}
        </span>
      </div>
    );
  }

  const details = ["Windows PC", release.version && `v${release.version}`, release.downloadSize].filter(Boolean).join(" · ");
  return (
    <a
      href={release.downloadUrl}
      rel="noopener"
      className={`group btn-shimmer relative inline-flex items-center gap-4 overflow-hidden chamfer-sm bg-gradient-to-r from-violet via-neon to-electric px-6 py-3.5 text-white shadow-[0_0_28px_rgb(168_85_247/0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_52px_rgb(168_85_247/0.8)] sm:px-7 sm:py-4 ${className}`}
    >
      <Download aria-hidden className="relative h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
      <span className="relative flex flex-col text-left">
        <span className="font-display text-[0.85rem] font-bold tracking-[0.2em] uppercase">Download Skyforge</span>
        {detailed && <span className="mt-0.5 text-xs text-white/80">{details}</span>}
      </span>
    </a>
  );
}
