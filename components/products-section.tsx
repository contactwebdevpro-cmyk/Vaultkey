"use client"

import { products } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

export function ProductsSection() {
  return (
    <section id="products" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Notre gamme
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Clés USB VaultKey
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            Choisissez la capacité adaptée à vos besoins. Toutes nos clés sont garanties et livrées gratuitement.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center sm:p-8">
          <h3 className="mb-2 text-xl font-semibold text-foreground">Besoin d&apos;aide pour choisir ?</h3>
          <p className="mb-4 text-muted-foreground">
            Notre équipe est disponible pour vous conseiller sur le produit adapté à vos besoins.
          </p>
          <a 
            href="mailto:contact@vaultkey.fr" 
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            Contactez-nous
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
