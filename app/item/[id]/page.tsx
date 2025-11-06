"use client"

import { useState, useEffect } from "react"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"
import Image from "next/image"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function ItemPage({ params }: { params: { id: string } }) {
  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, "foodItems", params.id)
        const docSnap = await getDoc(docRef)
        
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() })
        }
      } catch (error) {
        console.error("Error fetching item:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [params.id])

  if (loading) {
    return <div className="container py-8">Loading...</div>
  }

  if (!item) {
    return <div className="container py-8">Item not found</div>
  }

  return (
    <div className="container py-8">
      <Button 
        variant="ghost" 
        className="mb-4"
        onClick={() => router.back()}
      >
        ← Back to Menu
      </Button>

      <Card className="p-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative h-[300px] md:h-[400px]">
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              fill
              className="object-cover rounded-md"
            />
            {item.discount && (
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full">
                {item.discount.percentage}% OFF
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold">{item.name}</h1>
              <div className="flex items-center bg-primary/10 px-2 py-1 rounded">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="ml-1">{item.rating}</span>
              </div>
            </div>

            <p className="text-muted-foreground capitalize">{item.category}</p>

            <div className="flex items-center space-x-4">
              {item.discount ? (
                <>
                  <span className="text-2xl font-bold">
                    ${(item.price * (1 - item.discount.percentage / 100)).toFixed(2)}
                  </span>
                  <span className="text-xl text-muted-foreground line-through">
                    ${item.price}
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold">${item.price}</span>
              )}
            </div>

            <p className="text-muted-foreground">{item.description}</p>

            <Button size="lg" className="w-full md:w-auto">
              Add to Order
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

