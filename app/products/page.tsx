import Image from "next/image";
import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { CategoryTabs } from "@/components/ui/category-tabs";
import { ProductCard } from "@/components/ui/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { productCategories, products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="An elegant clinic skincare store built into the brand experience"
        description="Use this page to sell aftercare, best sellers, daily essentials, and clinic-recommended products in a way that feels premium rather than generic."
        image="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="pb-8">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Categories"
            title="Shop by skin need, category, or aftercare routine"
            description="Category filters make a clinic product page feel organized and intentionally merchandised."
          />
          <CategoryTabs items={productCategories} />
        </div>
      </section>

      <section className="section-space pt-8">
        <div className="container-shell grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>
      </section>

      <section className="section-space bg-[#fff6f3]">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Best Sellers"
              title="Build trust with routines clients can actually continue at home"
              description="This banner can be used for monthly product campaigns, launch bundles, treatment support kits, or clinic-exclusive recommendations."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/contact" className="button-primary">Ask for Recommendations</a>
              <a href="/products" className="button-secondary">Browse All Products</a>
            </div>
          </div>
          <Reveal>
            <div className="relative h-[360px] overflow-hidden rounded-[2rem] shadow-soft">
              <Image src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80" alt="Skincare product banner" fill className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {[
            ["Clinic Approved", "Product selections align with treatment experiences and aftercare recommendations."],
            ["Routine Friendly", "The store layout helps clients understand how products fit into simple daily use."],
            ["Conversion Ready", "Pricing, product cards, category tabs, and CTAs make the page feel close to a real e-commerce flow."],
          ].map(([title, description], index) => (
            <Reveal key={title} delay={index * 0.05}>
              <div className="card-soft p-6">
                <h3 className="text-xl font-semibold text-text">{title}</h3>
                <p className="mt-3 leading-7 text-muted">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA title="Need help choosing skincare that matches your treatment plan?" description="Book a consultation or ask for personalized product guidance based on your skin goals and treatment history." />
    </>
  );
}
