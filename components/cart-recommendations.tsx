"use client"

import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"
import { useCart } from "@/contexts/CartContext"
import { CartRecommendationEngine } from "@/utils/cartRecommendations"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

interface RecommendedItem {
  id: string
  name: string
  price: number
  imageUrl: string
  reason: string
}

export function CartRecommendations() {
  const { items } = useCart()
  const [recommendations, setRecommendations] = useState<RecommendedItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (items.length === 0) {
        setRecommendations([])
        setLoading(false)
        return
      }

      try {
        // Fetch all menu items to initialize the recommendation engine
        const itemsCollection = collection(db, "items")
        const snapshot = await getDocs(itemsCollection)
        const menuItems = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }))

        // Initialize recommendation engine
        const engine = new CartRecommendationEngine(menuItems)
        
        // Get recommendations
        const recs = engine.getRecommendations(items)
        
        // Map recommendations to items with full details
        const recommendedItems = recs.map(rec => {
          const item = menuItems.find(item => item.id === rec.itemId)
          return {
            id: item.id,
            name: item.name,
            price: item.price,
            imageUrl: item.imageUrl || "/placeholder.svg",
            reason: rec.reason
          }
        })

        setRecommendations(recommendedItems)
      } catch (error) {
        console.error("Error fetching recommendations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecommendations()
  }, [items])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recommended for You</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-24 flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (recommendations.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended for You</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {recommendations.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <div className="relative h-16 w-16">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover rounded-md"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.reason}</p>
                <p className="text-sm font-medium">${item.price.toFixed(2)}</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/menu/${item.id}`}>View</Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
} 