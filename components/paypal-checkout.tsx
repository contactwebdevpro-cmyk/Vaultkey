"use client"

import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js"
import { useCart } from "@/components/cart-provider"
import { useState } from "react"
import { CheckCircle, Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

function PayPalButtonsWrapper({ onSuccess }: { onSuccess: () => void }) {
  const { total, items } = useCart()
  const [{ isPending, isRejected }] = usePayPalScriptReducer()

  if (isPending) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (isRejected) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <AlertCircle className="h-10 w-10 text-yellow-500" />
        <p className="text-sm text-muted-foreground">
          Le service PayPal est temporairement indisponible.
        </p>
        <p className="text-xs text-muted-foreground">
          Veuillez réessayer plus tard ou nous contacter.
        </p>
      </div>
    )
  }

  return (
    <PayPalButtons
      style={{
        layout: "vertical",
        color: "blue",
        shape: "rect",
        label: "paypal",
      }}
      createOrder={(data, actions) => {
        return actions.order.create({
          intent: "CAPTURE",
          purchase_units: [
            {
              description: `VaultKey - ${items.length} article(s)`,
              amount: {
                currency_code: "EUR",
                value: total.toFixed(2),
                breakdown: {
                  item_total: {
                    currency_code: "EUR",
                    value: total.toFixed(2),
                  },
                },
              },
              items: items.map((item) => ({
                name: `${item.product.name} ${item.product.capacity}`,
                quantity: item.quantity.toString(),
                unit_amount: {
                  currency_code: "EUR",
                  value: item.product.price.toFixed(2),
                },
                category: "PHYSICAL_GOODS" as const,
              })),
            },
          ],
        })
      }}
      onApprove={async (data, actions) => {
        if (actions.order) {
          await actions.order.capture()
          onSuccess()
        }
      }}
      onError={(err) => {
        console.error("PayPal Error:", err)
      }}
    />
  )
}

export function PayPalCheckout() {
  const { total, clearCart, setCartOpen } = useCart()
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const handleSuccess = () => {
    setPaymentSuccess(true)
    setTimeout(() => {
      clearCart()
      setCartOpen(false)
      setPaymentSuccess(false)
    }, 3000)
  }

  if (paymentSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <CheckCircle className="h-16 w-16 text-green-500" />
        <h3 className="text-xl font-semibold text-foreground">Paiement réussi !</h3>
        <p className="text-sm text-muted-foreground">
          Merci pour votre commande. Vous recevrez un email de confirmation.
        </p>
      </div>
    )
  }

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID

  if (!clientId) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <AlertCircle className="h-10 w-10 text-yellow-500" />
        <p className="text-sm text-muted-foreground">
          Configuration PayPal en cours...
        </p>
      </div>
    )
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId,
        currency: "EUR",
        intent: "capture",
      }}
    >
      <PayPalButtonsWrapper onSuccess={handleSuccess} />
    </PayPalScriptProvider>
  )
}
