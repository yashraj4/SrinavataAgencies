import Image from "next/image"
import { Leaf, Phone, MapPin, Mail, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactFooter() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
            <h2 className="text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
              Let&apos;s get the right feed to your farm.
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Reach out for product details, pricing or dealership enquiries. We&apos;re happy to help you
              choose the best nutrition for your cattle.
            </p>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="tel:8886660116" className="flex items-center gap-3 text-foreground">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Phone className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">Call us</span>
                    <span className="font-medium">88866 60116</span>
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:info@srinavataagencies.com" className="flex items-center gap-3 text-foreground">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">Email</span>
                    <span className="font-medium">info@srinavataagencies.com</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-muted-foreground">Visit</span>
                  <span className="font-medium">Hyderabad, Telangana, India</span>
                </span>
              </li>
            </ul>
            <Button asChild size="lg" className="w-fit rounded-full">
              <a href="tel:8886660116" className="flex items-center gap-2">
                Call now
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>

          <div className="relative min-h-64 md:min-h-full">
            <Image
              src="/images/maize.png"
              alt="Close-up of golden maize kernels used in cattle feed"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 md:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Leaf className="size-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-tight text-foreground">Sri Navata</span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Agencies
              </span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Sri Navata Agencies. The truly good cattle feed.
          </p>
        </div>
      </div>
    </footer>
  )
}
