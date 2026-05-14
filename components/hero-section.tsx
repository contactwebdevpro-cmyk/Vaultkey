import { ArrowRight, ShieldCheck, Truck, RotateCcw, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { galleryImages } from "@/lib/products"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Trust badges bar */}
      <div className="border-b border-border bg-secondary/50 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 text-sm text-muted-foreground sm:gap-10">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-primary" />
            <span>Livraison gratuite</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Garantie 2-5 ans</span>
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4 text-primary" />
            <span>Retours 30 jours</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" />
            <span>Paiement sécurisé</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left column - Text content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Nouveau : USB 3.0 Ultra 2 To disponible
            </div>

            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Stockage USB{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Haute Performance
              </span>
            </h1>

            <p className="mb-8 text-pretty text-lg text-muted-foreground sm:text-xl">
              Découvrez la gamme VaultKey : des clés USB 3.0 de 128 Go à 2 To, 
              conçues pour la vitesse, la fiabilité et la mobilité. Qualité premium à prix accessible.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Button size="lg" asChild className="gap-2 px-8 text-base font-semibold">
                <a href="#products">
                  Voir les produits
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="px-8 text-base">
                <a href="#features">En savoir plus</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <p className="text-3xl font-bold text-primary sm:text-4xl">250</p>
                <p className="text-sm text-muted-foreground">Mo/s vitesse max</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary sm:text-4xl">2 To</p>
                <p className="text-sm text-muted-foreground">Capacité max</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary sm:text-4xl">5 ans</p>
                <p className="text-sm text-muted-foreground">Garantie</p>
              </div>
            </div>
          </div>

          {/* Right column - Image gallery */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                  <img 
                    src={galleryImages[0]} 
                    alt="VaultKey USB" 
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                  <img 
                    src={galleryImages[2]} 
                    alt="VaultKey USB" 
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                  <img 
                    src={galleryImages[1]} 
                    alt="VaultKey USB" 
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                  <img 
                    src={galleryImages[3]} 
                    alt="VaultKey USB" 
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card px-6 py-3 shadow-xl">
              <p className="text-center text-sm font-medium text-foreground">
                <span className="text-primary">+10 000</span> clients satisfaits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
