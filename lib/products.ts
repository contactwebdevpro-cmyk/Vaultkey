export interface Product {
  id: string
  name: string
  capacity: string
  price: number
  originalPrice: number
  description: string
  features: string[]
  images: string[]
  inStock: boolean
  badge?: string
}

export const galleryImages = [
  "https://ae01.alicdn.com/kf/S6722e37ffcab48469acbb863133abd97k.jpg",
  "https://ae01.alicdn.com/kf/S678d6434546a414a98105c08bf06e61cJ.jpg",
  "https://ae01.alicdn.com/kf/S65de45c29078421ebed5f9f8232a2eebH.jpg",
  "https://ae01.alicdn.com/kf/S9401eff0d5014240ac9480f29fd74fbdb.jpg",
  "https://ae01.alicdn.com/kf/S662cf951f71f49b28cef3f7e40c5e9f6n.jpg",
  "https://ae01.alicdn.com/kf/Sb346a935c8a742f4abac71aff193b788i.jpg",
]

export const products: Product[] = [
  {
    id: "vk-128gb",
    name: "VaultKey USB 3.0",
    capacity: "128 Go",
    price: 8,
    originalPrice: 15,
    description: "Idéal pour le stockage quotidien de vos documents et médias",
    features: [
      "Vitesse jusqu'à 150 Mo/s",
      "Compatible OTG (Type-C)",
      "Boîtier métal robuste",
      "Garantie 2 ans"
    ],
    images: [
      "https://ae-pic-a1.aliexpress-media.com/kf/Sf683c8fb0d884f5f947a19550e1da74eW.jpg_960x960q75.jpg_.avif",
      "https://ae01.alicdn.com/kf/S6722e37ffcab48469acbb863133abd97k.jpg",
      "https://ae01.alicdn.com/kf/S65de45c29078421ebed5f9f8232a2eebH.jpg"
    ],
    inStock: true
  },
  {
    id: "vk-256gb",
    name: "VaultKey USB 3.0",
    capacity: "256 Go",
    price: 12,
    originalPrice: 22,
    description: "Capacité doublée pour tous vos fichiers importants",
    features: [
      "Vitesse jusqu'à 150 Mo/s",
      "Compatible OTG (Type-C)",
      "Boîtier métal robuste",
      "Garantie 2 ans"
    ],
    images: [
      "https://ae-pic-a1.aliexpress-media.com/kf/Sa5638fc80670428d9c7d38bee24517eb6.jpg_960x960q75.jpg_.avif",
      "https://ae01.alicdn.com/kf/S678d6434546a414a98105c08bf06e61cJ.jpg",
      "https://ae01.alicdn.com/kf/S9401eff0d5014240ac9480f29fd74fbdb.jpg"
    ],
    inStock: true,
    badge: "Populaire"
  },
  {
    id: "vk-512gb",
    name: "VaultKey USB 3.0",
    capacity: "512 Go",
    price: 18,
    originalPrice: 32,
    description: "Stockage généreux pour vos projets volumineux",
    features: [
      "Vitesse jusqu'à 180 Mo/s",
      "Compatible OTG (Type-C)",
      "Boîtier métal premium",
      "Garantie 3 ans"
    ],
    images: [
      "https://ae-pic-a1.aliexpress-media.com/kf/S2b826c9c859f4262a6e06d35cacefcb2Q.jpg_960x960q75.jpg_.avif",
      "https://ae01.alicdn.com/kf/S662cf951f71f49b28cef3f7e40c5e9f6n.jpg",
      "https://ae01.alicdn.com/kf/S6722e37ffcab48469acbb863133abd97k.jpg"
    ],
    inStock: true
  },
  {
    id: "vk-1tb",
    name: "VaultKey USB 3.0 Pro",
    capacity: "1 To",
    price: 25,
    originalPrice: 45,
    description: "Capacité massive pour les professionnels exigeants",
    features: [
      "Vitesse jusqu'à 200 Mo/s",
      "Compatible OTG (Type-C)",
      "Boîtier métal premium",
      "Garantie 3 ans"
    ],
    images: [
      "https://ae-pic-a1.aliexpress-media.com/kf/S3b0c3784e1aa4c6a9859daacbaf08f45p.jpg_960x960q75.jpg_.avif",
      "https://ae01.alicdn.com/kf/Sb346a935c8a742f4abac71aff193b788i.jpg",
      "https://ae01.alicdn.com/kf/S65de45c29078421ebed5f9f8232a2eebH.jpg"
    ],
    inStock: true,
    badge: "Meilleur rapport"
  },
  {
    id: "vk-2tb",
    name: "VaultKey USB 3.0 Ultra",
    capacity: "2 To",
    price: 30,
    originalPrice: 55,
    description: "Le summum du stockage portable haute performance",
    features: [
      "Vitesse jusqu'à 250 Mo/s",
      "Compatible OTG (Type-C)",
      "Boîtier métal premium",
      "Garantie 5 ans"
    ],
    images: [
      "https://ae-pic-a1.aliexpress-media.com/kf/S712de35bad5a4a088526e7649c274b9as.jpg_960x960q75.jpg_.avif",
      "https://ae01.alicdn.com/kf/S9401eff0d5014240ac9480f29fd74fbdb.jpg",
      "https://ae01.alicdn.com/kf/S678d6434546a414a98105c08bf06e61cJ.jpg"
    ],
    inStock: true
  }
]
