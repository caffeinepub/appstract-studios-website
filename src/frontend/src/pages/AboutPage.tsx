import { Card, CardContent } from "@/components/ui/card";
import {
  DollarSign,
  Eye,
  HeartHandshake,
  Lightbulb,
  Star,
  Target,
  User,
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

export default function AboutPage() {
  useEffect(() => {
    document.title = "About — Appstract Studios";
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Page Hero */}
      <section className="hero-gradient py-24" aria-labelledby="about-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              Our Story
            </span>
            <h1
              id="about-heading"
              className="font-display text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight"
            >
              Building the Future,
              <span className="text-primary"> One Line at a Time</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We&apos;re a passionate team on a mission to make premium digital
              experiences accessible to every business, regardless of size.
            </p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24" aria-labelledby="vision-heading">
        <div className="container mx-auto px-4">
          <RevealSection className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-primary" />
              </div>
              <h2
                id="vision-heading"
                className="font-display text-4xl font-black text-foreground mb-6"
              >
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We envision a world where every business — from a one-person
                startup in a small town to an enterprise with global ambitions —
                has access to world-class digital tools that help them grow,
                compete, and succeed.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Technology should be an equalizer, not a barrier. At Appstract
                Studios, we&apos;re committed to democratizing digital
                excellence through affordable, high-quality development that
                levels the playing field.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl border border-primary/10 p-10">
              <blockquote className="text-foreground font-display font-semibold text-xl leading-relaxed italic">
                &ldquo;Every great business deserves a great digital presence.
                We make that possible.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-bold text-foreground text-sm">
                    Prakhar Sharma
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Founder, Appstract Studios
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Founder */}
      <section
        className="py-24 bg-secondary/50"
        aria-labelledby="founder-heading"
      >
        <div className="container mx-auto px-4">
          <RevealSection>
            <div className="max-w-4xl mx-auto">
              <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block text-center">
                The Person Behind It
              </span>
              <h2
                id="founder-heading"
                className="font-display text-4xl font-black text-foreground mb-12 text-center"
              >
                Meet the Founder
              </h2>
              <div className="grid md:grid-cols-3 gap-10 items-start">
                <div className="md:col-span-1 text-center">
                  <div className="h-36 w-36 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <User className="h-16 w-16 text-primary/60" />
                  </div>
                  <h3 className="font-display font-black text-xl text-foreground">
                    Prakhar Sharma
                  </h3>
                  <p className="text-primary text-sm font-semibold mt-1">
                    Founder &amp; Developer
                  </p>
                  <div className="flex justify-center gap-2 mt-3">
                    <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                      React
                    </span>
                    <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                      Node.js
                    </span>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Prakhar Sharma is a passionate developer and entrepreneur
                    who believes technology can transform businesses of any
                    size. With hands-on experience across full-stack web
                    development, mobile apps, and UI/UX design, he founded
                    Appstract Studios to make high-quality digital solutions
                    accessible and affordable.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Driven by a deep desire to solve real problems through clean
                    code and thoughtful design, Prakhar brings energy,
                    creativity, and technical excellence to every project. He
                    personally oversees each engagement to ensure the highest
                    standards of quality and client satisfaction.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    When he&apos;s not coding, Prakhar is exploring new
                    technologies, mentoring aspiring developers, and dreaming up
                    the next big solution that will help businesses grow.
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24" aria-labelledby="values-heading">
        <div className="container mx-auto px-4">
          <RevealSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Target className="h-6 w-6 text-primary" />
              <span className="text-primary font-semibold text-sm tracking-widest uppercase">
                What Drives Us
              </span>
            </div>
            <h2
              id="values-heading"
              className="font-display text-4xl font-black text-foreground"
            >
              Mission &amp; Values
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Our mission is to empower businesses with digital tools that
              perform, convert, and grow.
            </p>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Innovation",
                desc: "We stay ahead of the curve, embracing new technologies and approaches to deliver cutting-edge solutions.",
              },
              {
                icon: Star,
                title: "Quality",
                desc: "We hold every pixel and every line of code to the highest standard. Good enough is never good enough.",
              },
              {
                icon: DollarSign,
                title: "Affordability",
                desc: "Premium quality at fair prices. We believe cost should never be the reason a great idea doesn&apos;t get built.",
              },
              {
                icon: HeartHandshake,
                title: "Client Focus",
                desc: "Your success is our success. We listen deeply, communicate clearly, and deliver what you actually need.",
              },
            ].map((v, i) => (
              <RevealSection key={v.title} delay={i * 100}>
                <Card className="border-border hover:border-primary/30 transition-all duration-300 h-full">
                  <CardContent className="pt-8">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                      <v.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-foreground mb-3">
                      {v.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </CardContent>
                </Card>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
