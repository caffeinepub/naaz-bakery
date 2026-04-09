import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Gallery", to: "/#gallery" },
  { label: "About", to: "/#about" },
] as const;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle"
      data-ocid="site-header"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          data-ocid="header-logo"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">🎂</span>
          </div>
          <span className="font-display text-lg font-semibold text-foreground tracking-tight group-hover:text-primary transition-colors duration-200">
            Naaz Bakery
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.to}
              onClick={(e) => {
                const hash = link.to.includes("#")
                  ? link.to.split("#")[1]
                  : null;
                if (hash) {
                  e.preventDefault();
                  document
                    .getElementById(hash)
                    ?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                currentPath === link.to
                  ? "text-primary bg-primary/8"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="w-px h-5 bg-border mx-2" />
          <Link to="/quote">
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium shadow-warm transition-smooth"
              data-ocid="header-cta-quote"
            >
              Request a Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          data-ocid="header-mobile-toggle"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border bg-card px-6 py-4 flex flex-col gap-2"
          data-ocid="header-mobile-menu"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.to}
              onClick={(e) => {
                const hash = link.to.includes("#")
                  ? link.to.split("#")[1]
                  : null;
                if (hash) {
                  e.preventDefault();
                  document
                    .getElementById(hash)
                    ?.scrollIntoView({ behavior: "smooth" });
                }
                setMobileOpen(false);
              }}
              className="px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link to="/quote" onClick={() => setMobileOpen(false)}>
            <Button
              className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="header-mobile-cta-quote"
            >
              Request a Quote
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
