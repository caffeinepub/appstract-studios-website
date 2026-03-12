import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="dark-section border-t border-white/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="/assets/generated/appstract-logo-transparent.dim_120x120.png"
                alt="Appstract Studios"
                className="h-8 w-8 object-contain brightness-200"
              />
              <span className="font-display font-black text-lg tracking-tight">
                <span className="text-[oklch(0.68_0.19_200)]">APPSTRACT</span>{" "}
                <span className="text-white/80">STUDIOS</span>
              </span>
            </div>
            <p className="text-sm font-display font-semibold tracking-widest text-[oklch(0.68_0.19_200)]">
              LET YOUR DREAMS BE CODED
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Building modern apps and websites for growing businesses. Fast,
              affordable, and user-friendly digital solutions.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="./#"
                aria-label="Instagram"
                className="text-white/50 hover:text-[oklch(0.68_0.19_200)] transition-colors"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a
                href="./#"
                aria-label="LinkedIn"
                className="text-white/50 hover:text-[oklch(0.68_0.19_200)] transition-colors"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a
                href="./#"
                aria-label="X / Twitter"
                className="text-white/50 hover:text-[oklch(0.68_0.19_200)] transition-colors"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="./#"
                aria-label="Facebook"
                className="text-white/50 hover:text-[oklch(0.68_0.19_200)] transition-colors"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white mb-5 text-sm tracking-widest uppercase">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2">
                {[
                  { label: "Home", path: "/" },
                  { label: "About", path: "/about" },
                  { label: "Services", path: "/services" },
                  { label: "Contact", path: "/contact" },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-white/60 hover:text-[oklch(0.68_0.19_200)] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-white mb-5 text-sm tracking-widest uppercase">
              Contact Us
            </h3>
            <div className="space-y-3">
              <a
                href="tel:+919529507996"
                className="flex items-center gap-2 text-white/60 hover:text-[oklch(0.68_0.19_200)] transition-colors text-sm"
              >
                <Phone className="h-4 w-4 flex-shrink-0" />
                +91 9529507996
              </a>
              <a
                href="tel:+919667912732"
                className="flex items-center gap-2 text-white/60 hover:text-[oklch(0.68_0.19_200)] transition-colors text-sm"
              >
                <Phone className="h-4 w-4 flex-shrink-0" />
                +91 9667912732
              </a>
              <a
                href="mailto:nilesh9000@gmail.com"
                className="flex items-center gap-2 text-white/60 hover:text-[oklch(0.68_0.19_200)] transition-colors text-sm"
              >
                <Mail className="h-4 w-4 flex-shrink-0" />
                nilesh9000@gmail.com
              </a>
              <div className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5 text-[oklch(0.68_0.19_200)]" />
                <span className="leading-snug">
                  Plot no. 51A1, Suraj Nagar, Niwaru Road,
                  <br />
                  Vaid Ji Ka Chauraha, Jaipur, Rajasthan
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} APPSTRACT STUDIOS. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="hover:text-[oklch(0.68_0.19_200)] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
