"use client";

export default function BrowserMockup({ url }: { url: string }) {
  let displayUrl = url;
  try {
    displayUrl = new URL(url).hostname;
  } catch {
    // leave as-is if it's a placeholder, non-URL string
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-[--color-fg]/15 bg-[#111111] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
      {/* fake browser chrome */}
      <div className="flex items-center gap-2 border-b border-[--color-fg]/10 bg-[#161616] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[--color-fg]/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-[--color-fg]/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-[--color-fg]/20" />
        <div className="ml-3 flex-1 truncate rounded-md bg-[--color-fg]/5 px-3 py-1 font-mono text-[11px] text-[--color-fg]/50">
          {displayUrl}
        </div>
      </div>
      {/* live embedded preview — inset with padding so it reads as a "screen within a frame" */}
      <div className="bg-[#0d0d0d] p-3 sm:p-5">
        <div className="relative aspect-video w-full overflow-hidden rounded-md bg-black ring-1 ring-[--color-fg]/10">
          <iframe
            src={url}
            title="Template live preview"
            className="h-full w-full"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
