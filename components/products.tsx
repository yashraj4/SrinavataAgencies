import Image from "next/image"
import { Check } from "lucide-react"
import { products } from "@/lib/content"

export function Products() {
  const [featured, ...rest] = products

  return (
    <section id="products" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-3 md:max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-[0.16em] text-primary">Our products</span>
          <h2 className="text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
            Feed formulated for healthier cattle and richer milk.
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            From protein-rich premixes to purely organic wheat and maize feed, every product is made to
            keep your herd thriving.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* Featured product */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card lg:row-span-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:flex-1">
              <Image
                src="/images/feed-texture.png"
                alt="Premium mixed cattle feed ingredients including maize, wheat and pellets"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
                {featured.tag}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-foreground">{featured.name}</h3>
              <p className="leading-relaxed text-muted-foreground">{featured.description}</p>
              <ul className="mt-1 flex flex-col gap-2">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="size-4 text-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {rest.map((product) => (
            <article
              key={product.name}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold text-foreground">{product.name}</h3>
                <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-secondary-foreground">
                  {product.tag}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-1.5 text-xs text-foreground">
                    <Check className="size-3.5 text-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
