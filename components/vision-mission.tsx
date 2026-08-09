import Image from "next/image"
import { Eye, Target } from "lucide-react"

export function VisionMission() {
  return (
    <section id="vision" className="scroll-mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/farmer-feed.png"
              alt="A farmer holding golden cattle feed grain in their hands"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="flex flex-col gap-10">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
                Why we exist
              </span>
              <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
                Nourishing the cattle that nourish generations.
              </h2>
            </div>

            <div className="flex flex-col gap-8">
              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Eye className="size-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">Our Vision</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    Meeting the nutritional needs of generations to come requires a thoughtful, innovative
                    approach. We optimize feed ingredients to avoid depleting natural resources while meeting
                    the rising demand for animal proteins — reliable, innovative and money-saving solutions
                    built with a passion for people.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent-foreground">
                  <Target className="size-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">Our Mission</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    To develop and produce micro-ingredients for the feed industry, helping our customers
                    raise their animals in a cost-effective and sustainable way while respecting animal
                    health. Our approach is rooted in experience, operational excellence and family values.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
