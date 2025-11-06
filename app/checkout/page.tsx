"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, Check } from "lucide-react"
import { motion } from "framer-motion"
import { doc, updateDoc, increment, getDoc, addDoc, collection, serverTimestamp } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"
import { auth } from "@/firebase/firebaseConfig"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { PaymentMethods } from "@/components/payment-methods"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/contexts/CartContext"

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("sadapay")
  const [isProcessing, setIsProcessing] = useState(false)
  const [step, setStep] = useState(1)
  const [activeTab, setActiveTab] = useState("delivery")
  const [orderId, setOrderId] = useState("")
  const router = useRouter()
  const { toast } = useToast()
  const { items, subtotal, total, clearCart, isAuthenticated } = useCart()

  // Handle hydration
  useEffect(() => {
    setMounted(true)
    // Generate order ID only once after mounting
    setOrderId(`ORD-${Math.floor(100000 + Math.random() * 900000)}`)
  }, [])

  // Redirect if not authenticated
  useEffect(() => {
    if (mounted && !isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to proceed with checkout",
        variant: "destructive",
      })
      router.push("/auth/signin")
    }
  }, [isAuthenticated, router, toast, mounted])

  // Calculate tax (8%)
  const tax = subtotal * 0.08

  // Calculate delivery fee
  const deliveryFee = activeTab === "delivery" ? 2.99 : 0

  const handlePaymentMethodChange = (value: string) => {
    setPaymentMethod(value)
  }

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to place an order",
        variant: "destructive",
      })
      router.push("/auth/signin")
      return
    }

    setIsProcessing(true)

    try {
      const userId = auth.currentUser?.uid
      if (!userId) throw new Error("User not authenticated")

      // Create order document
      const orderRef = await addDoc(collection(db, "orders"), {
        orderId,
        userId,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          discount: item.discount
        })),
        subtotal,
        tax,
        deliveryFee,
        total: subtotal + tax + deliveryFee,
        status: "pending",
        paymentMethod,
        deliveryMethod: activeTab,
        createdAt: serverTimestamp()
      })

      // Update sold count for each item
      for (const item of items) {
        const itemRef = doc(db, "items", item.id)
        const itemSnap = await getDoc(itemRef)
        
        if (itemSnap.exists()) {
          await updateDoc(itemRef, {
            soldCount: increment(item.quantity)
          })
        }
      }

      // Clear the cart after successful order
      await clearCart()

      // Move to success step
    setStep(2)
    } catch (error) {
      console.error("Error processing order:", error)
      toast({
        title: "Error",
        description: "Failed to process your order. Please try again.",
        variant: "destructive",
      })
    } finally {
    setIsProcessing(false)
    }
  }

  const handleCompleteOrder = () => {
    toast({
      title: "Order placed successfully!",
      description: "Your order has been placed and will be delivered soon.",
    })
    router.push("/")
  }

  // Don't render until after hydration
  if (!mounted) {
    return null
  }

  if (!isAuthenticated) {
    return null // Don't render anything while redirecting
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <div className="flex items-center mb-6">
        <Link href="/cart" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary group">
          <ChevronLeft className="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" />
          Back to Cart
        </Link>
        <h1 className="text-3xl font-bold ml-auto">Checkout</h1>
      </div>

      {step === 1 ? (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Tabs defaultValue="delivery" value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="delivery">Delivery</TabsTrigger>
                <TabsTrigger value="pickup">Pickup</TabsTrigger>
              </TabsList>
              <TabsContent value="delivery" className="space-y-6 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Delivery Information</CardTitle>
                    <CardDescription>Enter your delivery address</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="first-name">First Name</Label>
                        <Input id="first-name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last-name">Last Name</Label>
                        <Input id="last-name" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State</Label>
                        <Input id="state" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP Code</Label>
                        <Input id="zip" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Delivery Instructions (Optional)</Label>
                      <Textarea id="notes" placeholder="Special instructions for delivery" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="pickup" className="space-y-6 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Pickup Information</CardTitle>
                    <CardDescription>Enter your contact details for pickup</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="pickup-first-name">First Name</Label>
                        <Input id="pickup-first-name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pickup-last-name">Last Name</Label>
                        <Input id="pickup-last-name" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pickup-email">Email</Label>
                      <Input id="pickup-email" type="email" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pickup-phone">Phone Number</Label>
                      <Input id="pickup-phone" type="tel" />
                    </div>
                    <div className="space-y-2">
                      <Label>Pickup Location</Label>
                      <div className="p-4 border rounded-md bg-muted/30">
                        <div className="flex items-center mb-2">
                          <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                            <span className="font-bold text-primary">G</span>
                          </div>
                          <div>
                            <h3 className="font-medium">Gourmet Restaurant</h3>
                            <p className="text-sm text-muted-foreground">123 Restaurant Street, Foodville</p>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <p>Opening Hours: 10:00 AM - 10:00 PM</p>
                          <p>Phone: (123) 456-7890</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pickup-time">Preferred Pickup Time</Label>
                      <Input id="pickup-time" type="time" min="10:00" max="22:00" />
                      <p className="text-xs text-muted-foreground">
                        Please select a time between 10:00 AM and 10:00 PM
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pickup-notes">Special Instructions (Optional)</Label>
                      <Textarea id="pickup-notes" placeholder="Any special instructions for your order" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
                <CardDescription>Select your preferred payment method</CardDescription>
              </CardHeader>
              <CardContent>
                <PaymentMethods selectedMethod={paymentMethod} onMethodChange={handlePaymentMethodChange} />
              </CardContent>
            </Card>
          </div>

          <div>
          <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden">
                      <Image src={item.imageUrl || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span>Qty: {item.quantity}</span>
                        {item.discount && (
                          <span className="ml-2 text-xs bg-red-100 text-red-800 px-1 py-0.5 rounded">
                            {item.discount.percentage}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-medium">
                        ${(item.discount ? item.price * (1 - item.discount.percentage / 100) : item.price).toFixed(2)}
                      </span>
                      {item.discount && (
                        <p className="text-sm text-muted-foreground line-through">
                          ${item.price.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                <Separator />

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${(subtotal + tax + deliveryFee).toFixed(2)}</span>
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
                <Button className="w-full" size="lg" onClick={handlePlaceOrder} disabled={isProcessing}>
                  {isProcessing ? "Processing..." : `Pay $${(subtotal + tax + deliveryFee).toFixed(2)}`}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto text-center py-12"
        >
          <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground mb-6">
            Your order has been placed and will be {activeTab === "delivery" ? "delivered" : "ready for pickup"}{" "}
            shortly.
          </p>
          <div className="p-4 border rounded-md bg-muted/30 mb-6 text-left">
            <h3 className="font-medium mb-2">Order Details</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Number:</span>
                <span className="font-medium">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="font-medium capitalize">{paymentMethod.replace("-", " ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="font-medium">${(subtotal + tax + deliveryFee).toFixed(2)}</span>
              </div>
            </div>
          </div>
          <Button onClick={handleCompleteOrder} size="lg">
            Continue Shopping
          </Button>
        </motion.div>
      )}
    </div>
  )
}

