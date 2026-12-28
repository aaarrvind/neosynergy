import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { ProductCard } from "@/components/ProductCard";
import { getCategoryTree, getServices, getFeaturedProducts, flattenTree } from "@/lib/supabase/queries";

/** Fills the four-column grid below. */
const FEATURED_LIMIT = 4;

// Hero fact strip — capabilities from the company profile; no invented figures.
const heroFacts = [
  { label: "Supply", value: "Machine tools, automation & cutting tools" },
  { label: "Install", value: "Commissioned by our own engineers" },
  { label: "Retrofit", value: "GSK controls, drives & servo motors" },
  { label: "Coverage", value: "UAE and the wider GCC" },
];

// Large-format photos for the range tiles. These win over the admin hero
// image because the tiles need ~1200px photography; other top-level
// categories fall back to their admin image.
const RANGE_IMAGE: Record<string, string> = {
  machines: "/images/hero-lathe-closeup.jpg",
  accessories: "/images/hero-sparks.jpg",
};

const SECTORS = ["Steel", "Aluminium", "Aviation", "Fibreglass", "Mining"];

/** Small uppercase label used to open each section. */
function Label({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p
      className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
        dark ? "text-white/45" : "text-graphite/45"
      }`}
    >
      {children}
    </p>
  );
}

export default async function HomePage() {
  const [tree, services, featuredProducts] = await Promise.all([
    getCategoryTree(),
    getServices(),
    getFeaturedProducts(FEATURED_LIMIT),
  ]);
  const allCategories = flattenTree(tree);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-graphite text-white">
        <Image
          src="/images/hero-robot-sparks.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[70%_center]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite/95 via-graphite/65 via-40% to-transparent to-80%"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-graphite/90 to-transparent"
        />

        <Container className="flex min-h-[calc(100svh-6.25rem)] flex-col justify-end pb-10 pt-24 lg:min-h-[44rem]">
          <div className="max-w-3xl">
            <h1 className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[5.25rem]">
              Building machines
              <br />
              <span className="text-white/55">for a better tomorrow.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              We supply, install, commission, and maintain machine tools, automation,
              and cutting tools — one accountable partner, from specification to
              production.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/products"
                className="arrow-link pressable inline-flex items-center gap-2.5 rounded bg-cyan px-6 py-3.5 text-sm font-semibold text-graphite hover:bg-white"
              >
                Explore the range <ArrowRight size={16} className="arrow-icon" />
              </Link>
              <Link
                href="/quote"
                className="arrow-link inline-flex items-center gap-2 border-b border-white/30 pb-1 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                Request a quote <ArrowUpRight size={15} className="arrow-icon" />
              </Link>
            </div>
          </div>

          {/* Fact strip */}
          <dl className="mt-16 grid grid-cols-2 border-t border-white/15 lg:mt-20 lg:grid-cols-4">
            {heroFacts.map((f, i) => (
              <div
                key={f.label}
                className={`py-5 pr-4 lg:pr-6 ${i > 0 ? "lg:border-l lg:border-white/15 lg:pl-6" : ""} ${
                  i % 2 === 1 ? "border-l border-white/15 pl-4" : ""
                } ${i >= 2 ? "border-t border-white/15 lg:border-t-0" : ""}`}
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">
                  {f.label}
                </dt>
                <dd className="mt-2 text-sm font-medium leading-snug text-white/90">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ── Statement ────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-20">
        <Container>
          <div className="max-w-5xl">
              <p className="font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-graphite sm:text-4xl lg:text-[2.85rem]">
                A Dubai machinery trading and production company.{" "}
                <span className="text-graphite/35">
                  We source, customise, install and maintain the machines industry runs on —
                  built for long service life, not just delivery day.
                </span>
              </p>
              <Link
                href="/about"
                className="arrow-link mt-10 inline-flex items-center gap-2 border-b border-graphite/25 pb-1 text-sm font-semibold text-graphite transition-colors hover:border-graphite"
              >
                About the company <ArrowRight size={15} className="arrow-icon" />
              </Link>
          </div>
        </Container>
      </section>

      {/* ── The range ────────────────────────────────────────── */}
      <section className="pb-16 sm:pb-24 lg:pb-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-steel-200 pt-8">
            <div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-graphite sm:text-[2.6rem]">
                Machines and the tooling around them.
              </h2>
            </div>
            <Link
              href="/products"
              className="arrow-link inline-flex items-center gap-2 text-sm font-semibold text-graphite/70 hover:text-graphite"
            >
              Full catalogue <ArrowRight size={15} className="arrow-icon" />
            </Link>
          </div>

          <div className="mt-10 grid gap-12 sm:mt-12 lg:grid-cols-2 lg:gap-10">
            {tree.map((node) => {
              const href = `/products/${node.pathSlugs.join("/")}`;
              const image = RANGE_IMAGE[node.slug] || node.heroImage;
              return (
                <div key={node.id}>
                  <Link
                    href={href}
                    className="zoom arrow-link group relative flex aspect-[16/10] items-end overflow-hidden rounded-sm bg-graphite"
                  >
                    {image && (
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="zoom-img object-cover"
                      />
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-graphite/85 via-graphite/20 to-transparent"
                    />
                    <div className="relative flex w-full items-end justify-between gap-4 p-6 lg:p-8">
                      <h3 className="font-display text-3xl font-semibold tracking-[-0.02em] text-white lg:text-4xl">
                        {node.name}
                      </h3>
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25 backdrop-blur transition-colors group-hover:bg-cyan group-hover:text-graphite group-hover:ring-cyan">
                        <ArrowUpRight size={18} className="arrow-icon" />
                      </span>
                    </div>
                  </Link>

                  {node.children.length > 0 && (
                    <ul className="mt-2 grid grid-cols-2 gap-x-5 sm:gap-x-8">
                      {node.children.map((child) => (
                        <li key={child.id} className="border-b border-steel-100">
                          <Link
                            href={`/products/${child.pathSlugs.join("/")}`}
                            className="arrow-link flex items-center justify-between gap-3 py-3.5 text-sm text-graphite/75 sm:text-[15px] transition-colors hover:text-graphite"
                          >
                            {child.name.trim()}
                            <ArrowRight size={14} className="arrow-icon flex-shrink-0 text-graphite/30" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Featured machines ────────────────────────────────── */}
      {/* Curated in the admin panel (products → Featured). The section is
          dropped when nothing is featured, so it never shows an empty grid. */}
      {featuredProducts.length > 0 && (
        <section className="bg-steel-50 py-16 sm:py-24 lg:py-28">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Label>Featured</Label>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-graphite sm:text-[2.6rem]">
                  In stock and in demand.
                </h2>
              </div>
              <Link
                href="/products"
                className="arrow-link inline-flex items-center gap-2 text-sm font-semibold text-graphite/70 hover:text-graphite"
              >
                All machines <ArrowRight size={15} className="arrow-icon" />
              </Link>
            </div>

            {/* Phones: swipeable strip (next card peeks in); sm+: grid */}
            <div className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {featuredProducts.map((product) => {
                const cat = allCategories.find((n) => n.id === product.categoryId);
                return (
                  <div key={product.slug} className="flex w-[78%] flex-shrink-0 snap-start sm:w-auto [&>*]:w-full">
                  <ProductCard
                    name={product.name}
                    description={product.tagline}
                    image={product.image}
                    href={`/products/${product.categoryPath.join("/")}/${product.slug}`}
                    categorySlug={product.categorySlug}
                    categoryName={cat?.name ?? product.categorySlug}
                    variants={product.variants}
                  />
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* ── What we do ───────────────────────────────────────── */}
      <section className="bg-graphite py-16 text-white sm:py-24 lg:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
                From the first spec to years of service.
              </h2>
              <Link
                href="/services"
                className="arrow-link mt-8 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-sm font-semibold transition-colors hover:border-white"
              >
                All services <ArrowRight size={15} className="arrow-icon" />
              </Link>
            </div>

            <ol className="border-t border-white/15">
              {services.map((service, i) => (
                <li
                  key={service.slug}
                  className="grid gap-2 border-b border-white/15 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-6 sm:py-7"
                >
                  <span className="font-mono text-xs text-cyan sm:pt-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">
                      {service.name}
                    </h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/55">
                      {service.shortDescription}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ── Special-purpose machinery ────────────────────────── */}
      <section className="py-16 sm:py-24 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/hero-handson.jpg"
                alt="Technician working on a sheet-metal bending machine"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </div>
            <div>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-graphite sm:text-[2.6rem]">
                When a standard machine won&rsquo;t do.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-graphite/65">
                Our design and engineering partner, Synergy International, builds
                special-purpose machinery around your process — and upgrades existing
                equipment for higher efficiency, lower operating cost, and lower power
                consumption.
              </p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-steel-200 pt-6 text-sm font-medium text-graphite/70">
                {SECTORS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <Link
                href="/contact?enquiry=Special-purpose%20machinery"
                className="arrow-link pressable mt-10 inline-flex items-center gap-2.5 rounded bg-graphite px-6 py-3.5 text-sm font-semibold text-white hover:bg-cyan hover:text-graphite"
              >
                Discuss a project <ArrowRight size={16} className="arrow-icon" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
