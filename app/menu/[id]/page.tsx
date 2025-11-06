"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { useCart } from "@/contexts/CartContext"
import { useToast } from "@/components/ui/use-toast"

export default function ItemPage() {
  const { id } = useParams()
  const router = useRouter()
  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change))
  }

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, "items", id as string)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() })
        } else {
          console.error("No such document!")
        }
      } catch (error) {
        console.error("Error fetching item:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [id])

  const handleAddToCart = async () => {
    if (!item) return

    try {
      await addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: quantity,
        imageUrl: item.imageUrl || "/placeholder.svg",
        discount: item.discount,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return <div className="container py-8 text-center">Loading...</div>
  }

  if (!item) {
    return <div className="container py-8 text-center">Item not found</div>
  }

  const discountedPrice = item.discount
    ? (item.price * (100 - item.discount.percentage)) / 100
    : undefined

  return (
    <div className="container py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        ← Back to Menu
      </Button>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative h-[300px] md:h-[400px]">
          <Image
            src={item.imageUrl || "/placeholder.svg"}
            alt={item.name}
            fill
            className="object-cover rounded-md"
          />
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{item.name}</h1>
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(item.rating || 0)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-muted stroke-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm ml-2">{(item.rating || 0).toFixed(1)}</span>
          </div>
          <p className="text-muted-foreground">{item.description}</p>

          {/* Ingredients Section */}
          {item.ingredients && (
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Ingredients:</h3>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.split(",").map((ingredient: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-muted rounded-full text-sm"
                  >
                    {ingredient.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center space-x-4">
            {discountedPrice ? (
              <>
                <span className="text-2xl font-bold text-primary">
                  ${discountedPrice.toFixed(2)}
                </span>
                <span className="text-lg text-muted-foreground line-through">
                  ${item.price.toFixed(2)}
                </span>
                <span className="text-sm text-green-600 font-medium">
                  ({item.discount.percentage}% off)
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold">${item.price.toFixed(2)}</span>
            )}
            <div className="flex items-center border rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuantityChange(-1)}
                className="px-2"
              >
                -
              </Button>
              <span className="px-3 py-1">{quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuantityChange(1)}
                className="px-2"
              >
                +
              </Button>
            </div>
          </div>
          <div className="flex gap-4">
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              Add to Cart (${((discountedPrice || item.price) * quantity).toFixed(2)})
            </Button>
            <Button size="lg" variant="outline" className="flex-1" onClick={() => router.push("/cart")}>
              View Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
