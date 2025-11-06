"use client"

import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Star, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function MenuPage() {
  const [items, setItems] = useState<any[]>([])
  const [filteredItems, setFilteredItems] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>([
    "All Categories",
    "Burgers",
    "Pizza",
    "Pasta",
    "Salads",
    "Desserts",
    "Appetizers",
    "Sides",
    "Drinks",
    "Main Courses",
  ])
  const [activeCategory, setActiveCategory] = useState("All Categories")
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState("grid")
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "items"))
        const fetchedItems = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setItems(fetchedItems)
        setFilteredItems(fetchedItems)
      } catch (error) {
        console.error("Error fetching menu items:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  useEffect(() => {
    const filtered = items.filter((item) => {
      const matchesCategory =
        activeCategory === "All Categories" || item.category === activeCategory
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    setFilteredItems(filtered)
  }, [activeCategory, searchQuery, items])

  if (loading) {
    return <div className="container py-8 text-center">Loading...</div>
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-2">Our Menu</h1>
      <p className="text-muted-foreground mb-6">Explore our delicious offerings</p>

      {/* Categories */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            className={`cursor-pointer ${
              activeCategory === category ? "bg-primary text-white" : "hover:bg-muted/50"
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Search and View Toggle */}
      <div className="flex items-center justify-between mb-6">
        <Input
          type="search"
          placeholder="Search menu..."
          className="w-full max-w-md"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <ToggleGroup
          type="single"
          value={viewMode}
          onValueChange={(value) => setViewMode(value || "grid")}
          className="ml-4"
        >
          <ToggleGroupItem value="grid" className="px-4 py-2">
            Grid
          </ToggleGroupItem>
          <ToggleGroupItem value="list" className="px-4 py-2">
            List
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Items */}
      <div
        className={`grid ${
          viewMode === "grid"
            ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            : "gap-4"
        }`}
      >
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`${
              viewMode === "grid" ? "overflow-hidden" : "flex items-center gap-4"
            }`}
          >
            <div className={`relative ${viewMode === "grid" ? "h-48 w-full" : "h-24 w-24"}`}>
              <Image
                src={item.imageUrl || "/placeholder.svg"}
                alt={item.name}
                fill
                className="object-cover rounded-md"
              />
              {item.discount && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {item.discount.percentage}% OFF
                </div>
              )}
            </div>
            <div className={`${viewMode === "grid" ? "p-4" : "flex-1"}`}>
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">{item.category}</p>
              <div className="flex items-center mt-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(item.rating || 0)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted stroke-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm ml-1">{(item.rating || 0).toFixed(1)}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                {item.discount ? (
                  <>
                    <span className="font-bold text-lg">
                      ${(item.price * (1 - item.discount.percentage / 100)).toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${item.price.toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="font-bold text-lg">${item.price.toFixed(2)}</span>
                )}
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => router.push(`/menu/${item.id}`)}
                >
                  View
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Dish Button - Fixed bottom right */}
      <Button
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 z-50"
        size="lg"
        onClick={() => router.push("/custom-dish")}
        title="Create Custom Dish"
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  )
}

