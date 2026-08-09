import Image from "next/image"
import { MapPin, ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { stats } from "@/lib/content"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 md:px-8 md:pb-16 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-accent" />
              Trusted cattle nutrition since 2003
            </span>

            <h1 className="text-balance font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Make a healthy choice for your cattle.
            </h1>

            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              The truly good cattle feed. We craft organic, mineral-rich feed that keeps your cattle
              healthy and naturally improves milk yield — backed by decades of agribusiness experience.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="rounded-full">
                <a href="#products" className="flex items-center gap-2">
                  Explore our products
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <a href="#contact">Talk to us</a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" />
                100% organic, no harmful chemicals
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" />
                Hyderabad, Telangana
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-sm">
              <Image
                src="/images/hero-cattle.png"
                alt="Healthy dairy cows grazing in a green pasture at golden hour"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-border bg-card p-4 shadow-md sm:block">
              <p className="font-serif text-2xl font-semibold text-foreground">+20%</p>
              <p className="text-xs text-muted-foreground">protein in our premix feed</p>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-16 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card px-4 py-5 text-center md:px-5 md:py-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-serif text-2xl font-semibold text-foreground md:text-3xl">{stat.value}</dd>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
