import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

const BUSINESS_HOURS = [
  { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-card border-t border-border" data-ocid="site-footer">
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎂</span>
              <span className="font-display text-base font-semibold text-foreground">
                Naaz Bakery
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Handcrafted custom cakes for life's most special moments. Every
              layer made with love and the finest ingredients.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Hours
            </h3>
            <ul className="space-y-2.5">
              {BUSINESS_HOURS.map(({ day, hours }) => (
                <li key={day} className="flex flex-col">
                  <span className="text-xs font-medium text-foreground">
                    {day}
                  </span>
                  <span className="text-xs text-muted-foreground">{hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary/70" />
                <span>
                  M.R Colony, Phulwari Sharif,
                  <br />
                  Patna, Bihar
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone size={15} className="shrink-0 text-primary/70" />
                <a
                  href="tel:+919534013645"
                  className="hover:text-foreground transition-colors"
                >
                  9534013645
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail size={15} className="shrink-0 text-primary/70" />
                <a
                  href="mailto:hello@naazbakery.com"
                  className="hover:text-foreground transition-colors"
                >
                  hello@naazbakery.com
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "Gallery", href: "/#gallery" },
                { label: "About Us", href: "/#about" },
                { label: "Request a Quote", href: "/quote" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Naaz Bakery. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
