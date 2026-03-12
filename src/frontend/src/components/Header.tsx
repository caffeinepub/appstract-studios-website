import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", path: "/", ocid: "nav.home.link" },
  { label: "About", path: "/about", ocid: "nav.about.link" },
  { label: "Services", path: "/services", ocid: "nav.services.link" },
  { label: "Contact", path: "/contact", ocid: "nav.contact.link" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      {/* Logo - centred */}
      <div className="flex justify-center pt-4 pb-2">
        <Link to="/" className="flex items-center group">
          <img
            src="/assets/uploads/APPSTRACT-STUDIOS-LOGO-2--1.png"
            alt="Appstract Studios"
            className="h-24 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Desktop Nav - centred below logo */}
      <nav className="container mx-auto flex items-center justify-between px-4 pb-3">
        <div className="hidden md:flex items-center justify-center gap-1 w-full">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              data-ocid={link.ocid}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                currentPath === link.path
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:text-foreground hover:bg-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact">
            <Button
              size="sm"
              className="ml-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex w-full justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4 animate-fade-in">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-ocid={link.ocid}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                  currentPath === link.path
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setMobileOpen(false)}>
              <Button
                size="sm"
                className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
