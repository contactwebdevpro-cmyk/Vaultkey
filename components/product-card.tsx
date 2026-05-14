"use client"

import { useState } from "react"
import { ShoppingCart, Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Product } from "@/lib/products"
import { useCart } from "@/components/cart-provider"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )

  const handleAddToCart = () => {
    addToCart(product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <Card className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
      {product.badge && (
        <div className="absolute right-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          {product.badge}
        </div>
      )}
      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-secondary to-secondary/50">
          <img
            src={product.images[selectedImage]}
            alt={`${product.name} ${product.capacity}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {discount > 0 && (
            <div className="absolute left-3 top-3 rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">
              -{discount}%
            </div>
          )}
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-2 border-t border-border bg-secondary/30 p-3">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`h-14 w-14 overflow-hidden rounded-lg border-2 transition-all ${
                  selectedImage === index
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
                aria-label={`Voir image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${product.name} vue ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="p-5">
          <div className="mb-3 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 text-xs text-muted-foreground">(127 avis)</span>
          </div>

          <div className="mb-2">
            <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
            <p className="text-2xl font-bold text-primary">{product.capacity}</p>
          </div>

          <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>

          <ul className="mb-4 flex flex-wrap gap-2">
            {product.features.slice(0, 2).map((feature, index) => (
              <li
                key={index}
                className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground"
              >
                <Check className="h-3 w-3 text-green-400" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mb-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-foreground">
              {product.price.toFixed(2)} €
            </span>
            {product.originalPrice > product.price && (
              <span className="text-lg text-muted-foreground line-through">
                {product.originalPrice.toFixed(2)} €
              </span>
            )}
          </div>

          <Button
            className="w-full gap-2 font-semibold"
            size="lg"
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            {isAdded ? (
              <>
                <Check className="h-5 w-5" />
                Ajouté au panier
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                Ajouter au panier
              </>
            )}
          </Button>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            Livraison gratuite - Retours sous 30 jours
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
