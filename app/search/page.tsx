"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, SlidersHorizontal, Star, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Mock food items data
  const foodItems = [
    {
      id: 1,
      name: "Spicy Chicken Burger",
      price: 12.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.5,
      category: "Burgers",
      discount: { type: "A", percentage: 10 },
    },
    {
      id: 2,
      name: "Truffle Pasta",
      price: 15.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.8,
      category: "Pasta",
    },
    {
      id: 3,
      name: "Avocado Salad",
      price: 9.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.2,
      category: "Salads",
    },
    {
      id: 4,
      name: "Chocolate Lava Cake",
      price: 7.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.9,
      category: "Desserts",
      discount: { type: "B", percentage: 15 },
    },
    {
      id: 5,
      name: "Classic Beef Burger",
      price: 11.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.7,
      category: "Burgers",
    },
    {
      id: 6,
      name: "Margherita Pizza",
      price: 13.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.6,
      category: "Pizza",
      discount: { type: "C", percentage: 5 },
    },
    {
      id: 7,
      name: "Caesar Salad",
      price: 8.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.3,
      category: "Salads",
    },
    {
      id: 8,
      name: "Tiramisu",
      price: 6.99,
      image: "/placeholder.svg?height=200&width=200",
      rating: 4.8,
      category: "Desserts",
    },
  ]

  // Filter items based on search query
  const filteredItems = foodItems.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="container px-4 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
      >
        <h1 className="text-3xl font-bold">Search Menu</h1>
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative flex-1 md:w-[300px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search food items..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full"
                onClick={() => setSearchQuery("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="hover:bg-primary/10">
                <SlidersHorizontal className="h-4 w-4" />
                <span className="sr-only">Filter</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Filter Options</SheetTitle>
                <SheetDescription>Refine your search results</SheetDescription>
              </SheetHeader>
              <div className="grid gap-6 py-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Categories</h3>
                  <div className="space-y-2">
                    {["Burgers", "Pizza", "Pasta", "Salads", "Desserts"].map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox id={`category-${category}`} />
                        <Label htmlFor={`category-${category}`}>{category}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Price Range</h3>
                  <Slider defaultValue={[0, 50]} max={50} step={1} />
                  <div className="flex items-center justify-between">
                    <span className="text-sm">$0</span>
                    <span className="text-sm">$50</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Rating</h3>
                  <RadioGroup defaultValue="all">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="all" id="rating-all" />
                      <Label htmlFor="rating-all">All Ratings</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4+" id="rating-4+" />
                      <Label htmlFor="rating-4+">4+ Stars</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3+" id="rating-3+" />
                      <Label htmlFor="rating-3+">3+ Stars</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-medium">Discounts</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="discount-only" />
                      <Label htmlFor="discount-only">Discounted Items Only</Label>
                    </div>
                  </div>
                </div>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button>Apply Filters</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>

      <div className="flex gap-2 mb-6 flex-wrap">
        <Badge variant="outline" className="bg-background hover:bg-muted/50 cursor-pointer">
          All Categories
        </Badge>
        <Badge variant="outline" className="bg-background hover:bg-muted/50 cursor-pointer">
          Burgers
        </Badge>
        <Badge variant="outline" className="bg-background hover:bg-muted/50 cursor-pointer">
          Pizza
        </Badge>
        <Badge variant="outline" className="bg-background hover:bg-muted/50 cursor-pointer">
          Pasta
        </Badge>
        <Badge variant="outline" className="bg-background hover:bg-muted/50 cursor-pointer">
          Salads
        </Badge>
        <Badge variant="outline" className="bg-background hover:bg-muted/50 cursor-pointer">
          Desserts
        </Badge>
      </div>

      <AnimatePresence>
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
          </div>
        ) : filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12"
          >
            <h2 className="text-xl font-semibold mb-2">No items found</h2>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </motion.div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {filteredItems.map((item) => (
              <motion.div key={item.id} variants={item} layout>
                <Link href={`/item/${item.id}`}>
                  <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 group">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {item.discount && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          {item.discount.percentage}% OFF
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm ml-1">{item.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between items-center">
                      {item.discount ? (
                        <div>
                          <span className="font-bold">
                            ${(item.price * (1 - item.discount.percentage / 100)).toFixed(2)}
                          </span>
                          <span className="text-sm text-muted-foreground line-through ml-2">${item.price}</span>
                        </div>
                      ) : (
                        <span className="font-bold">${item.price}</span>
                      )}
                      <Button
                        size="sm"
                        variant="secondary"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        View
                      </Button>
                    </CardFooter>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

