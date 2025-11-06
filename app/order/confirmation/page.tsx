"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Check, ChevronLeft, MapPin, CalendarClock } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<any>(null)
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  useEffect(() => {
    // In a real app, this would be an API call to get the order details
    if (orderId) {
      // Get orders from localStorage (in a real app, this would be from a database)
      const orders = JSON.parse(localStorage.getItem("adminOrders") || "[]")
      const foundOrder = orders.find((o: any) => o.id === orderId)

      if (foundOrder) {
        setOrder(foundOrder)
      } else {
        // Fallback to a mock order if not found
        setOrder({
          id: orderId,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          customer: {
            address: "123 Main St, Cityville, ST 12345",
          },
          method: "Delivery",
          paymentMethod: "Cash",
          items: [{ name: "Spicy Chicken Burger", quantity: 1, price: 12.99 }],
          total: 17.02,
        })
      }
    }
  }, [orderId])

  if (!order) {
    return (
      <div className="container px-4 py-8 md:py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Loading order details...</h2>
      </div>
    )
  }

  // Calculate estimated delivery/pickup time (30-45 minutes from now)
  const now = new Date()
  const estimatedDelivery = new Date(now.getTime() + (30 + Math.floor(Math.random() * 15)) * 60000)
  const estimatedTime = estimatedDelivery.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

  return (
    <div className="container px-4 py-8 md:py-12">
      <div className="flex items-center mb-6">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary group">
          <ChevronLeft className="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Order Confirmed!</CardTitle>
            <CardDescription>
              Thank you for your order. We've received your order and will begin processing it right away.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 border rounded-md bg-muted/30">
              <div className="flex flex-col md:flex-row md:justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Order Number</p>
                  <p className="font-medium">{order.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Order Date</p>
                  <p className="font-medium">{order.date}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-medium">{order.paymentMethod}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Order Details</h3>
              <div className="space-y-2">
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${(order.total * 0.08).toFixed(2)}</span>
                </div>
                {order.method === "Delivery" && (
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>$2.99</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-md bg-primary/10">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center mr-3">
                  <CalendarClock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Estimated {order.method === "Delivery" ? "Delivery" : "Pickup"} Time</h3>
                  <p className="text-sm text-muted-foreground">Today, {estimatedTime}</p>
                </div>
              </div>
            </div>

            {order.method === "Delivery" && (
              <div className="p-4 border rounded-md">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-muted/50 rounded-full flex items-center justify-center mr-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-medium">Delivery Address</h3>
                    <p className="text-sm text-muted-foreground">{order.customer.address}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col space-y-2">
            <Button asChild className="w-full">
              <Link href="/menu">Order More Food</Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/">Return to Home</Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}

