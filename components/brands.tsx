import { Handshake } from "lucide-react"
import { brands } from "@/lib/content"

export function Brands() {
  return (
    <section id="brands" className="scroll-mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-3 md:max-w-2xl">
          <span className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] text-primary-foreground/70">
            <Handshake className="size-4" />
            We are dealers of
          </span>
          <h2 className="text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Authorized partners of India&apos;s leading feed brands.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex flex-col gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6"
            >
              <h3 className="font-serif text-xl font-semibold">{brand.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {brand.lines.map((line) => (
                  <li
                    key={line}
                    className="rounded-full border border-primary-foreground/20 px-3 py-1 text-xs font-medium text-primary-foreground/90"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
