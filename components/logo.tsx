import { Shirt } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="flex size-9 shrink-0 -rotate-6 items-center justify-center rounded-xl bg-coral text-coral-foreground shadow-[0_3px_0_0_rgba(30,42,50,0.15)]">
        <Shirt className="size-5" aria-hidden />
      </span>
      <span className="font-display text-lg font-bold leading-none text-ink">
        {siteConfig.name}
      </span>
    </div>
  );
}
