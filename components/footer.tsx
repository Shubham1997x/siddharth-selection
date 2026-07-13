import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-dashed border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Logo />
            <p className="mt-2 text-sm text-muted-foreground">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="grid gap-2 text-sm text-ink/80 sm:text-right">
            <div className="flex items-center gap-2 sm:justify-end">
              <MapPin className="size-4 shrink-0 text-coral" aria-hidden />
              <span>{siteConfig.address}</span>
            </div>
            <div className="flex items-center gap-2 sm:justify-end">
              <Phone className="size-4 shrink-0 text-coral" aria-hidden />
              <a
                href={`tel:+${siteConfig.whatsappNumber}`}
                className="hover:text-coral"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2 sm:justify-end">
              <Mail className="size-4 shrink-0 text-coral" aria-hidden />
              <a
                href={`mailto:${siteConfig.enquiryEmail}`}
                className="hover:text-coral"
              >
                {siteConfig.enquiryEmail}
              </a>
            </div>
            <div className="flex items-center gap-2 sm:justify-end">
              <Clock className="size-4 shrink-0 text-coral" aria-hidden />
              <span>{siteConfig.hours}</span>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All outfits shown are
          subject to availability.
        </p>
      </div>
    </footer>
  );
}
