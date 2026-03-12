import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  DollarSign,
  ExternalLink,
  Globe,
  HeartHandshake,
  Lightbulb,
  Palette,
  Rocket,
  Smartphone,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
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

const projects = [
  {
    title: "Business Portfolio Website",
    description:
      "A clean, modern portfolio site for a local business showcasing their services and work.",
    tags: ["React", "Tailwind CSS"],
    gradient: "from-primary/30 via-accent/20 to-primary/10",
    accentColor: "oklch(0.52 0.22 255)",
  },
  {
    title: "E-commerce Landing Page",
    description:
      "High-converting product landing page with responsive design and contact form integration.",
    tags: ["React", "TypeScript"],
    gradient: "from-accent/30 via-primary/20 to-accent/10",
    accentColor: "oklch(0.60 0.20 200)",
  },
  {
    title: "Service Booking App",
    description:
      "Full-stack web app for managing service appointments and client communication.",
    tags: ["Motoko", "React"],
    gradient: "from-primary/20 via-accent/30 to-primary/20",
    accentColor: "oklch(0.55 0.22 230)",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section
        className="hero-gradient min-h-[90vh] flex items-center"
        aria-labelledby="hero-heading"
      >
        <div className="container mx-auto px-4 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in-up">
              <Rocket className="h-4 w-4" />
              New Tech Startup · India
            </div>
            <h1
              id="hero-heading"
              className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-foreground mb-4 animate-fade-in-up animate-delay-100"
            >
              Appstract Studios
            </h1>
            <p className="text-primary font-semibold text-lg md:text-xl tracking-widest uppercase mb-6 animate-fade-in-up animate-delay-150">
              Let Your Dreams Be Coded
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-10 animate-fade-in-up animate-delay-200">
              Affordable, fast, and user-friendly digital solutions. We turn
              your vision into a product your customers love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
              <Link to="/contact">
                <Button
                  size="lg"
                  data-ocid="hero.primary_button"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  data-ocid="hero.secondary_button"
                  className="border-primary/30 text-primary hover:bg-primary/5 font-semibold px-8"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section
        className="py-24 section-gradient"
        aria-labelledby="about-preview-heading"
      >
        <div className="container mx-auto px-4">
          <RevealSection className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
                About Us
              </span>
              <h2
                id="about-preview-heading"
                className="font-display text-4xl font-black text-foreground mb-6 leading-tight"
              >
                A New Wave in Digital Development
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Appstract Studios is a fresh tech startup on a mission to help
                businesses of all sizes thrive in the digital world. We build
                modern, high-performance apps and websites that your customers
                will love.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Founded by{" "}
                <strong className="text-foreground">Prakhar Sharma</strong>, we
                combine cutting-edge technology with thoughtful design to
                deliver digital products that are fast, beautiful, and
                affordable.
              </p>
              <Link to="/about">
                <Button
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary/5 font-semibold"
                >
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Projects Delivered", value: "0", icon: Code2 },
                { label: "Happy Clients", value: "0", icon: Users },
                { label: "Technologies Used", value: "15+", icon: Rocket },
                { label: "Months Experience", value: "2", icon: TrendingUp },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/30 transition-colors"
                >
                  <stat.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                  <div className="font-display font-black text-3xl text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Key Features */}
      <section
        className="py-24 bg-secondary/50"
        aria-labelledby="features-heading"
      >
        <div className="container mx-auto px-4">
          <RevealSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              Why We&apos;re Different
            </span>
            <h2
              id="features-heading"
              className="font-display text-4xl font-black text-foreground"
            >
              Key Features
            </h2>
          </RevealSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: DollarSign,
                title: "Cost Effective Solutions",
                desc: "Premium quality at startup-friendly prices. We believe great digital products shouldn't break the bank.",
                delay: 0,
              },
              {
                icon: Zap,
                title: "Fast Loading Performance",
                desc: "Every millisecond matters. We optimize for speed so your users never wait and your rankings never drop.",
                delay: 100,
              },
              {
                icon: Palette,
                title: "User Friendly Designs",
                desc: "Intuitive interfaces that guide users effortlessly. Beautiful and functional — never one without the other.",
                delay: 200,
              },
            ].map((f) => (
              <RevealSection key={f.title} delay={f.delay}>
                <Card className="border-border hover:border-primary/30 transition-all duration-300 group h-full">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <f.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-display text-xl">
                      {f.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24" aria-labelledby="why-heading">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
                Why Choose Us
              </span>
              <h2
                id="why-heading"
                className="font-display text-4xl font-black text-foreground mb-8 leading-tight"
              >
                We Build Digital Products That Actually Work
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: Lightbulb,
                    text: "Fresh ideas and modern technologies",
                  },
                  {
                    icon: HeartHandshake,
                    text: "Dedicated attention to every project",
                  },
                  {
                    icon: DollarSign,
                    text: "Affordable solutions for startups and small businesses",
                  },
                  {
                    icon: TrendingUp,
                    text: "Focus on performance and usability",
                  },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-foreground font-medium leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </RevealSection>
            <RevealSection delay={200}>
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-primary/10 p-8 space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                  <span className="font-display font-bold text-foreground">
                    Our Promise to You
                  </span>
                </div>
                {[
                  "100% custom-built, no templates",
                  "Mobile-first, fully responsive",
                  "On-time delivery, always",
                  "Post-launch support included",
                  "SEO-ready from day one",
                ].map((promise) => (
                  <div
                    key={promise}
                    className="flex items-center gap-3 text-muted-foreground"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    {promise}
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Services Cards */}
      <section
        className="py-24 bg-secondary/50"
        aria-labelledby="services-preview-heading"
      >
        <div className="container mx-auto px-4">
          <RevealSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              What We Do
            </span>
            <h2
              id="services-preview-heading"
              className="font-display text-4xl font-black text-foreground"
            >
              Our Services
            </h2>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Globe,
                title: "Website Development",
                desc: "Modern, fast, responsive websites built with cutting-edge tech.",
              },
              {
                icon: Smartphone,
                title: "App Development",
                desc: "Cross-platform mobile apps that delight users on any device.",
              },
              {
                icon: Palette,
                title: "UI/UX Design",
                desc: "User-centered designs that are both beautiful and intuitive.",
              },
              {
                icon: Rocket,
                title: "Startup Digital Solutions",
                desc: "Everything a new startup needs to launch online successfully.",
              },
            ].map((s, i) => (
              <RevealSection key={s.title} delay={i * 80}>
                <Link to="/services">
                  <Card className="border-border hover:border-primary/30 transition-all duration-300 group h-full cursor-pointer">
                    <CardHeader>
                      <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
                        <s.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <CardTitle className="font-display text-lg">
                        {s.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {s.desc}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </RevealSection>
            ))}
          </div>
          <RevealSection className="text-center mt-12">
            <Link to="/services">
              <Button
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary/5 font-semibold"
              >
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </RevealSection>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24" aria-labelledby="process-heading">
        <div className="container mx-auto px-4">
          <RevealSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              How We Work
            </span>
            <h2
              id="process-heading"
              className="font-display text-4xl font-black text-foreground"
            >
              Our Process
            </h2>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Lightbulb,
                title: "Understanding Your Idea",
                desc: "We start with a deep-dive into your vision, goals, and target audience.",
              },
              {
                step: "02",
                icon: Palette,
                title: "Designing the Solution",
                desc: "We craft wireframes and designs that align with your brand and users.",
              },
              {
                step: "03",
                icon: Code2,
                title: "Development & Testing",
                desc: "Robust code, rigorous testing, and performance optimization at every step.",
              },
              {
                step: "04",
                icon: Rocket,
                title: "Launch & Support",
                desc: "Smooth deployment and ongoing support to keep everything running perfectly.",
              },
            ].map((p, i) => (
              <RevealSection key={p.step} delay={i * 100}>
                <div>
                  <div className="font-display font-black text-6xl text-primary/10 leading-none mb-4">
                    {p.step}
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <p.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section
        className="py-24 bg-secondary/50"
        aria-labelledby="portfolio-heading"
      >
        <div className="container mx-auto px-4">
          <RevealSection className="text-center mb-16">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              Portfolio
            </span>
            <h2
              id="portfolio-heading"
              className="font-display text-4xl font-black text-foreground"
            >
              Sample Work
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Concept projects showcasing the type of work we&apos;re ready to
              build for you.
            </p>
          </RevealSection>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <RevealSection key={project.title} delay={(i + 1) * 100}>
                <Card className="border-border overflow-hidden group hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                  <div
                    className={`h-52 bg-gradient-to-br ${project.gradient} flex items-end p-5 relative overflow-hidden`}
                  >
                    {/* Decorative grid pattern */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(45deg, transparent, transparent 14px, oklch(0.52 0.22 255 / 0.06) 14px, oklch(0.52 0.22 255 / 0.06) 15px)",
                      }}
                    />
                    {/* Top-right decorative circle */}
                    <div
                      className="absolute -top-6 -right-6 h-24 w-24 rounded-full opacity-20"
                      style={{
                        background: `radial-gradient(circle, ${project.accentColor}, transparent)`,
                      }}
                    />
                    <div className="relative z-10 flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 text-primary/70" />
                      <span className="font-display font-bold text-foreground/80 text-sm">
                        Concept
                      </span>
                    </div>
                  </div>
                  <CardContent className="pt-5 pb-6">
                    <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 border-0"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 dark-section" aria-labelledby="cta-heading">
        <div className="container mx-auto px-4 text-center">
          <RevealSection>
            <span className="text-[oklch(0.68_0.19_200)] font-semibold text-sm tracking-widest uppercase mb-4 block">
              Ready to Build?
            </span>
            <h2
              id="cta-heading"
              className="font-display text-4xl md:text-5xl font-black text-white mb-6"
            >
              Ready to Start?
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
              Let&apos;s turn your idea into reality. Reach out today and get a
              free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button
                  size="lg"
                  data-ocid="cta.primary_button"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  data-ocid="cta.secondary_button"
                  className="border-white/20 text-white hover:bg-white/10 font-semibold px-10"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
