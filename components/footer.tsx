import { Mail, MapPin, Phone, ShieldCheck, Truck, CreditCard, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      {/* Trust section */}
      <div className="border-b border-border bg-secondary/30 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Livraison Gratuite</h4>
                <p className="text-sm text-muted-foreground">Sur toutes les commandes en France</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Paiement Sécurisé</h4>
                <p className="text-sm text-muted-foreground">Transactions cryptées PayPal</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Retours 30 Jours</h4>
                <p className="text-sm text-muted-foreground">Satisfait ou remboursé</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Expédition Rapide</h4>
                <p className="text-sm text-muted-foreground">Sous 24-48h ouvrées</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <span className="text-xl font-bold text-primary-foreground">VK</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-foreground">VaultKey</span>
            </div>
            <p className="mb-6 max-w-md text-muted-foreground">
              Solutions de stockage USB haute performance pour professionnels et particuliers. 
              Qualité, fiabilité et prix compétitifs depuis 2020.
            </p>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2">
              <ShieldCheck className="h-5 w-5 text-green-500" />
              <span className="text-sm text-muted-foreground">Site sécurisé - Paiement crypté</span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                contact@vaultkey.fr
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                +33 1 23 45 67 89
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary" />
                Paris, France
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Informations
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="transition-colors hover:text-foreground">
                  Conditions générales de vente
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-foreground">
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-foreground">
                  Livraison et retours
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-foreground">
                  FAQ - Questions fréquentes
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-foreground">
                  Mentions légales
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} VaultKey. Tous droits réservés. SIRET: 123 456 789 00012
          </p>
          <div className="flex items-center gap-4">
            <img 
              src="https://www.paypalobjects.com/webstatic/mktg/Logo/pp-logo-100px.png" 
              alt="PayPal" 
              className="h-6 opacity-70"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
