"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/contexts/CartContext"
import { useRouter } from "next/navigation"
import { CartRecommendations } from "@/components/cart-recommendations"

export default function CartPage() {
  const router = useRouter()
  const { items, removeFromCart, updateQuantity, loading, subtotal, total } = useCart()

  if (loading) {
    return (
      <div className="container px-4 py-8 text-center">
        <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground animate-pulse" />
        <h2 className="text-xl font-semibold mt-4">Loading your cart...</h2>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid gap-8 md:grid-cols-[1fr,400px]">
        <div className="space-y-8">
          {items.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-8">
                <ShoppingBag className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">Your cart is empty</p>
                <p className="text-muted-foreground mb-4">Add items to get started</p>
                <Button asChild>
                  <Link href="/menu">Browse Menu</Link>
                </Button>
              </CardContent>
            </Card>
      ) : (
            <>
              <Card>
                <CardContent className="divide-y p-0">
                  {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-md overflow-hidden">
                            <Image src={item.imageUrl || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <div className="flex items-center mt-1">
                        {item.discount ? (
                          <>
                            <span className="font-medium">
                              ${(item.price * (1 - item.discount.percentage / 100)).toFixed(2)}
                            </span>
                            <span className="text-sm text-muted-foreground line-through ml-2">
                              ${item.price.toFixed(2)}
                            </span>
                            <span className="text-xs bg-red-100 text-red-800 px-1.5 py-0.5 rounded ml-2">
                              {item.discount.percentage}% OFF
                            </span>
                          </>
                        ) : (
                          <span className="font-medium">${item.price.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                          <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Remove</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
                </CardContent>
              </Card>
              
              <CartRecommendations />
            </>
          )}
          </div>

        <div className="space-y-6">
          <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span>${(subtotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                <span>$2.99</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="pt-4 space-y-4">
                  <div className="space-y-2">
                    <Label>Delivery Method</Label>
                    <RadioGroup defaultValue="delivery">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="delivery" id="delivery" />
                        <Label htmlFor="delivery">Delivery</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pickup" id="pickup" />
                        <Label htmlFor="pickup">Pickup</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="promo">Promo Code</Label>
                    <div className="flex gap-2">
                      <Input id="promo" placeholder="Enter code" />
                      <Button variant="outline">Apply</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
              <Button className="w-full" size="lg" onClick={() => router.push("/checkout")}>
                  Proceed to Checkout
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
    </div>
  )
}

