"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat, ArrowLeft, ShoppingCart, Check } from "lucide-react"
import Image from "next/image"

export default function OrderSummaryPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [orderDetails, setOrderDetails] = useState<any>(null)
  const [orderConfirmed, setOrderConfirmed] = useState(false)

  useEffect(() => {
    // Get order details from URL parameters
    const dishName = searchParams.get('dishName')
    const ingredients = searchParams.get('ingredients')
    const cookingInstructions = searchParams.get('cookingInstructions')
    const image = searchParams.get('image')
    const price = searchParams.get('price')
    const orderTime = searchParams.get('orderTime')

    if (dishName && ingredients && cookingInstructions && price) {
      setOrderDetails({
        dishName,
        ingredients,
        cookingInstructions,
        image,
        price,
        quantity: 1,
        orderTime
      })
    } else {
      // If no order details, redirect back to custom dish page
      router.push('/custom-dish')
    }
  }, [searchParams, router])

  const handleConfirmOrder = () => {
    setOrderConfirmed(true)
    // Here you can add logic to save the order to database
    console.log("Order confirmed:", orderDetails)
  }

  if (!orderDetails) {
    return (
      <div className="container py-8 text-center">
        <p>Loading order details...</p>
      </div>
    )
  }

  if (orderConfirmed) {
    return (
      <div className="container py-8 max-w-2xl">
        <div className="text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <Check className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-green-600">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground">
            Your custom dish "{orderDetails.dishName}" has been ordered successfully.
          </p>
          <p className="text-sm text-muted-foreground">
            Total: <span className="font-bold text-green-600">${orderDetails.price}</span>
          </p>
          <div className="space-y-2">
            <Button
              onClick={() => router.push('/menu')}
              className="mr-4"
            >
              Back to Menu
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/custom-dish')}
            >
              Create Another Dish
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => router.back()}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <ShoppingCart className="h-8 w-8" />
          Order Summary
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChefHat className="h-5 w-5" />
            Your Custom Dish Order
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Order Image */}
            <div>
              {orderDetails.image ? (
                <div className="relative w-full h-80 rounded-lg overflow-hidden">
                  <Image
                    src={orderDetails.image}
                    alt={orderDetails.dishName}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    AI Generated
                  </div>
                </div>
              ) : (
                <div className="w-full h-80 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <ChefHat className="h-16 w-16 mx-auto text-gray-400" />
                    <p className="text-gray-600">Your Custom Dish</p>
                  </div>
                </div>
              )}
            </div>

            {/* Order Details */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">{orderDetails.dishName}</h2>
                <p className="text-muted-foreground">Custom Made Dish</p>
              </div>

              <div>
                <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2">
                  Ingredients
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  {orderDetails.ingredients.split('\n').filter((line: string) => line.trim()).map((ingredient: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 py-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">{ingredient.trim()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-2">
                  Cooking Instructions
                </h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-700 whitespace-pre-line">{orderDetails.cookingInstructions}</p>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Quantity:</span>
                    <span className="font-medium">{orderDetails.quantity}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Order Time:</span>
                    <span className="text-sm text-muted-foreground">{orderDetails.orderTime}</span>
                  </div>
                  <div className="flex justify-between items-center text-xl font-bold border-t pt-3">
                    <span>Total:</span>
                    <span className="text-green-600">${orderDetails.price}</span>
                  </div>
                </div>

                <Button 
                  className="w-full mt-6" 
                  size="lg"
                  onClick={handleConfirmOrder}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Confirm Order
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 