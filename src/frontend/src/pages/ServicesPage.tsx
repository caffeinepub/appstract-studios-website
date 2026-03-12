import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Palette,
  Rocket,
  Smartphone,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import { useReveal } from "../hooks/useReveal";

function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Custom websites built with modern technologies like React, Next.js, and TypeScript. Fast, responsive, and SEO-ready from day one.",
    features: [
      "Custom design & development",
      "Mobile-first, fully responsive",
      "Performance optimized",
      "SEO-ready architecture",
      "CMS integration available",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps for iOS and Android. We use React Native and Flutter to deliver smooth, high-performance apps.",
    features: [
      "iOS & Android support",
      "Cross-platform development",
      "Push notifications",
      "Offline functionality",
      "App Store submission support",
    ],
  },
  {
    icon: Rocket,
    title: "Startup Website Creation",
    description:
      "Tailored packages designed specifically for startups and new businesses. Get online fast with a professional presence that converts.",
    features: [
      "Launch-ready in weeks",
      "Startup-friendly pricing",
      "Landing page optimization",
      "Lead capture forms",
      "Analytics setup",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that puts your customers first. From wireframes to high-fidelity prototypes, we design experiences people love.",
    features: [
      "User research & personas",
      "Wireframing & prototyping",
      "Design systems",
      "Figma deliverables",
      "Usability testing",
    ],
  },
  {
    icon: Zap,
    title: "Website Optimization",
    description:
      "Speed up your existing website, improve your SEO rankings, and boost conversions with data-driven performance improvements.",
    features: [
      "Core Web Vitals optimization",
      "SEO audit & improvements",
      "Image & asset optimization",
      "Code splitting & lazy loading",
      "Lighthouse score improvement",
    ],
  },
];

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Services — Appstract Studios";
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Page Hero */}
      <section
        className="hero-gradient py-24"
        aria-labelledby="services-heading"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              What We Offer
            </span>
            <h1
              id="services-heading"
              className="font-display text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight"
            >
              Services Built for
              <span className="text-primary"> Modern Business</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From concept to launch and beyond — we provide end-to-end digital
              solutions that help your business grow.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24" aria-labelledby="services-list-heading">
        <div className="container mx-auto px-4">
          <h2 id="services-list-heading" className="sr-only">
            All Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <RevealSection key={service.title} delay={i * 80}>
                <article
                  data-ocid={`services.item.${i + 1}`}
                  className="group h-full"
                >
                  <Card className="border-border hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                    <CardHeader>
                      <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <CardTitle className="font-display text-xl">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <ul className="space-y-2 mb-6">
                        {service.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Link to="/contact">
                        <Button
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                          data-ocid={`services.cta.${i + 1}`}
                        >
                          Get Started
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-24 dark-section"
        aria-labelledby="services-cta-heading"
      >
        <div className="container mx-auto px-4 text-center">
          <RevealSection>
            <h2
              id="services-cta-heading"
              className="font-display text-3xl md:text-4xl font-black text-white mb-4"
            >
              Not Sure What You Need?
            </h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8 leading-relaxed">
              Let&apos;s have a conversation. We&apos;ll help you figure out
              exactly what will move the needle for your business.
            </p>
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10"
              >
                Book a Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
