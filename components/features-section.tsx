import { Zap, Shield, Usb, Gauge, Award, Headphones } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Transferts Ultra Rapides",
    description: "Jusqu'à 250 Mo/s avec USB 3.0. Transférez un film HD en quelques secondes.",
  },
  {
    icon: Shield,
    title: "Qualité Garantie",
    description: "Construction métal robuste avec garantie jusqu'à 5 ans selon le modèle.",
  },
  {
    icon: Usb,
    title: "Double Connectique",
    description: "USB-A et USB-C (OTG) pour smartphone, tablette et ordinateur.",
  },
  {
    icon: Gauge,
    title: "Capacité Massive",
    description: "De 128 Go à 2 To pour stocker des milliers de fichiers.",
  },
  {
    icon: Award,
    title: "Marque de Confiance",
    description: "Plus de 10 000 clients satisfaits à travers l&apos;Europe.",
  },
  {
    icon: Headphones,
    title: "Support Réactif",
    description: "Équipe dédiée disponible par email pour vous accompagner.",
  },
]

const testimonials = [
  {
    name: "Marie L.",
    role: "Photographe",
    content: "Parfait pour sauvegarder mes shootings. La vitesse de transfert est impressionnante !",
    rating: 5
  },
  {
    name: "Thomas D.",
    role: "Développeur",
    content: "Le 1 To est devenu mon compagnon quotidien. Rapport qualité/prix imbattable.",
    rating: 5
  },
  {
    name: "Sophie M.",
    role: "Étudiante",
    content: "Compact, fiable et abordable. Exactement ce dont j'avais besoin pour mes cours.",
    rating: 5
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border bg-gradient-to-b from-secondary/30 to-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Pourquoi nous choisir
          </p>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            La qualité VaultKey
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            Des clés USB conçues pour durer, avec des performances qui font la différence au quotidien
          </p>
        </div>

        <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Avis clients
            </p>
            <h3 className="text-2xl font-bold text-foreground sm:text-3xl">
              Ce que nos clients disent
            </h3>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="text-center">
                <div className="mb-4 flex justify-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground italic">&ldquo;{testimonial.content}&rdquo;</p>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
