import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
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

const OFFICE_ADDRESS =
  "Plot no. 51A1, Suraj Nagar, Niwaru Road, Vaid Ji Ka Chauraha, Jaipur, Rajasthan — 302012";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact — Appstract Studios";
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { actor } = useActor();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      if (!actor) throw new Error("Actor not ready");
      await actor.submitContactFormEntry(name, email, message);
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="overflow-x-hidden">
      {/* Page Hero */}
      <section
        className="hero-gradient py-24"
        aria-labelledby="contact-heading"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase mb-4 block">
              Get In Touch
            </span>
            <h1
              id="contact-heading"
              className="font-display text-5xl md:text-6xl font-black text-foreground mb-6 leading-tight"
            >
              Let&apos;s Build Something
              <span className="text-primary"> Great Together</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a project in mind? A question? Or just want to say hello?
              We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24" aria-label="Contact details and form">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <RevealSection className="space-y-8">
              <div>
                <h2 className="font-display text-3xl font-black text-foreground mb-8">
                  Contact Information
                </h2>
                <div className="space-y-5">
                  <a
                    href="tel:+919529507996"
                    className="flex items-center gap-4 group"
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                        Phone
                      </p>
                      <p className="text-foreground font-semibold">
                        +91 9529507996
                      </p>
                    </div>
                  </a>
                  <a
                    href="tel:+919667912732"
                    className="flex items-center gap-4 group"
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                        Phone
                      </p>
                      <p className="text-foreground font-semibold">
                        +91 9667912732
                      </p>
                    </div>
                  </a>
                  <a
                    href="mailto:nilesh9000@gmail.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                        Email
                      </p>
                      <p className="text-foreground font-semibold">
                        nilesh9000@gmail.com
                      </p>
                    </div>
                  </a>
                  {/* Office Address */}
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                        Our Office
                      </p>
                      <p className="text-foreground font-semibold leading-snug">
                        {OFFICE_ADDRESS}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919529507996"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp_button"
              >
                <Button
                  size="lg"
                  className="w-full bg-[oklch(0.55_0.18_145)] hover:bg-[oklch(0.50_0.18_145)] text-white font-bold"
                >
                  <SiWhatsapp className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </Button>
              </a>

              {/* Map Placeholder */}
              <div>
                <h3 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Find Us Here
                </h3>
                <div
                  className="h-56 rounded-2xl border border-border bg-secondary flex flex-col items-center justify-center gap-3 relative overflow-hidden"
                  style={{
                    backgroundImage: `
                      linear-gradient(oklch(0.88 0.02 255 / 0.5) 1px, transparent 1px),
                      linear-gradient(90deg, oklch(0.88 0.02 255 / 0.5) 1px, transparent 1px)
                    `,
                    backgroundSize: "30px 30px",
                  }}
                >
                  <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-display font-bold text-foreground">
                      Appstract Studios
                    </span>
                    <span className="text-muted-foreground text-xs leading-snug max-w-xs">
                      Plot no. 51A1, Suraj Nagar, Niwaru Road,
                      <br />
                      Vaid Ji Ka Chauraha, Jaipur, Rajasthan
                    </span>
                  </div>
                </div>
              </div>

              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="pt-5 pb-5">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-foreground font-semibold text-sm mb-1">
                        Quick Response
                      </p>
                      <p className="text-muted-foreground text-sm">
                        We typically respond within 24 hours on business days.
                        For urgent queries, WhatsApp is the fastest way to reach
                        us.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </RevealSection>

            {/* Contact Form */}
            <RevealSection delay={200}>
              <Card className="border-border">
                <CardContent className="pt-8 pb-8 px-8">
                  <h2 className="font-display font-black text-2xl text-foreground mb-8">
                    Send Us a Message
                  </h2>

                  {submitted ? (
                    <div
                      data-ocid="contact.success_state"
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-foreground mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground text-sm max-w-xs">
                        Thanks for reaching out. We&apos;ll get back to you
                        within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        className="mt-6 border-primary/30 text-primary"
                        onClick={() => setSubmitted(false)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="text-foreground font-medium"
                        >
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          data-ocid="contact.name.input"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="text-foreground font-medium"
                        >
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          data-ocid="contact.email.input"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="message"
                          className="text-foreground font-medium"
                        >
                          Message
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your project..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          data-ocid="contact.message.textarea"
                          required
                          rows={5}
                          className="resize-none"
                        />
                      </div>

                      {isSubmitting && (
                        <div
                          data-ocid="contact.loading_state"
                          className="flex items-center gap-2 text-muted-foreground text-sm"
                        >
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending your message...
                        </div>
                      )}

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        data-ocid="contact.submit_button"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
                        size="lg"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
