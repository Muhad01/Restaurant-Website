"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, MapPin, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/components/ui/use-toast"

export default function OrderPage() {
  const [deliveryMethod, setDeliveryMethod] = useState("delivery")
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const itemId = searchParams.get("id")

  // Mock food items data for lookup
  const foodItems = [
    {
      id: 1,
      name: "Spicy Chicken Burger",
      price: 12.99,
      image: "/placeholder.svg?height=200&width=200",
      description:
        "Our signature spicy chicken burger features a juicy chicken breast marinated in our secret spice blend, topped with fresh lettuce, tomato, and our special sauce, all served on a toasted brioche bun.",
      quantity: 1,
      discount: { type: "A", percentage: 10 },
    },
    {
      id: 2,
      name: "Truffle Pasta",
      price: 15.99,
      image: "/placeholder.svg?height=200&width=200",
      description: "Handmade pasta tossed in a creamy truffle sauce with mushrooms and parmesan cheese.",
      quantity: 1,
    },
    {
      id: 3,
      name: "Avocado Salad",
      price: 9.99,
      image: "/placeholder.svg?height=200&width=200",
      description: "Fresh mixed greens with sliced avocado, cherry tomatoes, cucumber, and a light vinaigrette.",
      quantity: 1,
    },
    {
      id: 4,
      name: "Chocolate Lava Cake",
      price: 7.99,
      image: "/placeholder.svg?height=200&width=200",
      description: "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.",
      quantity: 1,
      discount: { type: "B", percentage: 15 },
    },
  ]

  useEffect(() => {
    if (itemId) {
      const item = foodItems.find((item) => item.id === Number(itemId))
      if (item) {
        setSelectedItem(item)
      }
    }
  }, [itemId])

  // Form state
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    notes: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setAddress((prev) => ({ ...prev, [id]: value }))
  }

  const handlePlaceOrder = async () => {
    // Validate form
    if (deliveryMethod === "delivery" && (!address.street || !address.city || !address.state || !address.zip)) {
      toast({
        title: "Missing information",
        description: "Please fill in all required address fields",
        variant: "destructive",
      })
      return
    }

    if (!address.firstName || !address.lastName || !address.email || !address.phone) {
      toast({
        title: "Missing information",
        description: "Please fill in all required contact fields",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)

    // Calculate total price
    let itemPrice = selectedItem.price
    if (selectedItem.discount) {
      itemPrice = itemPrice * (1 - selectedItem.discount.percentage / 100)
    }

    const tax = itemPrice * 0.08
    const deliveryFee = deliveryMethod === "delivery" ? 2.99 : 0
    const total = itemPrice + tax + deliveryFee

    // Create order object
    const order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      customer: {
        name: `${address.firstName} ${address.lastName}`,
        email: address.email,
        phone: address.phone,
        address:
          deliveryMethod === "delivery"
            ? `${address.street}, ${address.city}, ${address.state} ${address.zip}`
            : "Pickup at restaurant",
      },
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      total: total,
      status: "Pending",
      items: [
        {
          name: selectedItem.name,
          quantity: selectedItem.quantity,
          price: selectedItem.price,
        },
      ],
      method: deliveryMethod,
      paymentMethod: paymentMethod,
    }

    // Simulate saving order to database
    try {
      // In a real app, this would be an API call to save the order
      console.log("Saving order:", order)

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Store in localStorage for demo purposes (in a real app, this would be in a database)
      const existingOrders = JSON.parse(localStorage.getItem("adminOrders") || "[]")
      existingOrders.push(order)
      localStorage.setItem("adminOrders", JSON.stringify(existingOrders))

      // Success
      setIsProcessing(false)

      // Redirect to confirmation page
      router.push(`/order/confirmation?orderId=${order.id}`)
    } catch (error) {
      setIsProcessing(false)
      toast({
        title: "Error placing order",
        description: "There was a problem processing your order. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (!selectedItem) {
    return (
      <div className="container px-4 py-8 md:py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Loading...</h2>
        <p>If nothing appears, please go back to the menu and select an item.</p>
        <Button asChild className="mt-4">
          <Link href="/menu">Back to Menu</Link>
        </Button>
      </div>
    )
  }

  // Calculate price with discount if applicable
  const itemPrice = selectedItem.discount
    ? selectedItem.price * (1 - selectedItem.discount.percentage / 100)
    : selectedItem.price

  // Calculate tax and total
  const tax = itemPrice * 0.08
  const deliveryFee = deliveryMethod === "delivery" ? 2.99 : 0
  const total = itemPrice + tax + deliveryFee

  return (
    <div className="container px-4 py-8 md:py-12">
      <div className="flex items-center mb-6">
        <Link href="/menu" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary group">
          <ChevronLeft className="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" />
          Back to Menu
        </Link>
        <h1 className="text-3xl font-bold ml-auto">Place Order</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Method</CardTitle>
              <CardDescription>Choose how you want to receive your order</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod} className="space-y-4">
                <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="delivery" id="delivery" />
                  <Label htmlFor="delivery" className="flex items-center cursor-pointer">
                    <div className="h-8 w-8 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Delivery</p>
                      <p className="text-sm text-muted-foreground">Get your food delivered to your address</p>
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="pickup" id="pickup" />
                  <Label htmlFor="pickup" className="flex items-center cursor-pointer">
                    <div className="h-8 w-8 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Pickup</p>
                      <p className="text-sm text-muted-foreground">Pick up your order from our restaurant</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{deliveryMethod === "delivery" ? "Delivery" : "Contact"} Information</CardTitle>
              <CardDescription>
                {deliveryMethod === "delivery"
                  ? "Enter your delivery address"
                  : "Enter your contact details for pickup"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" value={address.firstName} onChange={handleInputChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" value={address.lastName} onChange={handleInputChange} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" value={address.email} onChange={handleInputChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" value={address.phone} onChange={handleInputChange} required />
              </div>

              {deliveryMethod === "delivery" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="street">Street Address *</Label>
                    <Input id="street" value={address.street} onChange={handleInputChange} required />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input id="city" value={address.city} onChange={handleInputChange} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State *</Label>
                      <Input id="state" value={address.state} onChange={handleInputChange} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">ZIP Code *</Label>
                      <Input id="zip" value={address.zip} onChange={handleInputChange} required />
                    </div>
                  </div>
                </>
              )}

              {deliveryMethod === "pickup" && (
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
              )}

              <div className="space-y-2">
                <Label htmlFor="notes">Special Instructions (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder={
                    deliveryMethod === "delivery"
                      ? "Special instructions for delivery"
                      : "Any special instructions for your order"
                  }
                  value={address.notes}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Select your preferred payment method</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash" className="flex items-center cursor-pointer">
                    <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-xs">$</span>
                    </div>
                    <div>
                      <p className="font-medium">Cash on {deliveryMethod === "delivery" ? "Delivery" : "Pickup"}</p>
                      <p className="text-sm text-muted-foreground">
                        Pay when you {deliveryMethod === "delivery" ? "receive" : "pick up"} your order
                      </p>
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex items-center cursor-pointer">
                    <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-xs">CC</span>
                    </div>
                    <div>
                      <p className="font-medium">Credit/Debit Card</p>
                      <p className="text-sm text-muted-foreground">Pay with your card</p>
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value="sadapay" id="sadapay" />
                  <Label htmlFor="sadapay" className="flex items-center cursor-pointer">
                    <div className="h-8 w-8 bg-[#FF5A5F] rounded-full flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-xs">SP</span>
                    </div>
                    <div>
                      <p className="font-medium">SadaPay</p>
                      <p className="text-sm text-muted-foreground">Pay securely with SadaPay</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative h-16 w-16 rounded-md overflow-hidden">
                  <Image
                    src={selectedItem.image || "/placeholder.svg"}
                    alt={selectedItem.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{selectedItem.name}</p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <span>Qty: {selectedItem.quantity}</span>
                    {selectedItem.discount && (
                      <span className="ml-2 text-xs bg-red-100 text-red-800 px-1 py-0.5 rounded">
                        {selectedItem.discount.percentage}% OFF
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-medium">${itemPrice.toFixed(2)}</span>
                  {selectedItem.discount && (
                    <p className="text-sm text-muted-foreground line-through">
                      ${selectedItem.price.toFixed(2)}
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${itemPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {deliveryMethod === "delivery" && (
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>$2.99</span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              <div className="pt-4 space-y-4">
                <div className="space-y-2">
                  <Label>Delivery Method</Label>
                  <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="delivery" id="delivery-summary" />
                      <Label htmlFor="delivery-summary">Delivery</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pickup" id="pickup-summary" />
                      <Label htmlFor="pickup-summary">Pickup</Label>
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
              <Button 
                className="w-full" 
                size="lg"
                onClick={handlePlaceOrder} 
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  `Place Order • $${total.toFixed(2)}`
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

