"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Star, TrendingUp, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MenuItem {
  id: string
  name: string
  price: number
  imageUrl?: string
  rating?: number
  discount?: {
    percentage: number
  } | null
  soldCount?: number
  category?: string
  ingredients?: string
  createdAt?: any
}

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const [newArrivals, setNewArrivals] = useState<MenuItem[]>([])
  const [popularItems, setPopularItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true)
        
        const itemsRef = collection(db, "items")
        const q = query(itemsRef, orderBy("createdAt", "desc"), limit(4))
        const snapshot = await getDocs(q)

        if (!snapshot.empty) {
          const items = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
              id: doc.id,
              name: data.name || "",
              price: data.price || 0,
              category: data.category || "",
              ingredients: data.ingredients || "",
              imageUrl: "/placeholder.svg", // Add your image URL here
              rating: 4.5, // Default rating
              soldCount: 0,
              discount: data.discount || null,
              createdAt: data.createdAt
            };
          });
          setNewArrivals(items);
        }

        // Fetch popular items (sorted by soldCount)
        const popularItemsQuery = query(
          collection(db, "items"),
          orderBy("soldCount", "desc"),
          limit(4)
        )
        const popularItemsSnapshot = await getDocs(popularItemsQuery)
        const mostSoldItems = popularItemsSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || "",
            price: data.price || 0,
            imageUrl: data.imageUrl || "/placeholder.svg",
            rating: data.rating || 4.5,
            soldCount: data.soldCount || 0,
            category: data.category || "",
            ingredients: data.ingredients || "",
            discount: data.discount || null,
          };
        }) as MenuItem[]
        
        setPopularItems(mostSoldItems)
      } catch (error) {
        console.error("Error fetching items:", error)
        setNewArrivals([])
        setPopularItems([])
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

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
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-primary/10 via-primary/5 to-background relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col justify-center space-y-4"
            >
              <div className="space-y-2">
                <Badge className="mb-2 bg-primary/20 text-primary hover:bg-primary/30 transition-colors">
                  Taste the Difference
                </Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Delicious Food <span className="text-primary">Delivered</span> to Your Door
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Enjoy our wide selection of gourmet meals prepared by expert chefs. Order now for a culinary
                  experience.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/menu">
                  <Button size="lg" className="group">
                    Browse Menu
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative h-[300px] lg:h-[400px] w-full rounded-xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 rounded-xl"></div>
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
                alt="Restaurant hero image"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-6 left-0 right-0 h-12 bg-gradient-to-r from-primary/10 via-primary/5 to-background transform -skew-y-3"></div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={item}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors"
            >
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">
                Our ingredients are sourced from local farms and premium suppliers.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors"
            >
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">We deliver your food hot and fresh within 30 minutes of ordering.</p>
            </motion.div>

            <motion.div
              variants={item}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors"
            >
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <ChevronRight className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Ordering</h3>
              <p className="text-muted-foreground">Our intuitive platform makes ordering your favorite meals simple.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tighter">New Arrivals</h2>
              <p className="text-muted-foreground">Try our latest culinary creations</p>
            </div>
            <Link href="/menu" className="flex items-center text-primary mt-4 md:mt-0 group">
              View all <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="mt-4">Loading new arrivals...</p>
            </div>
          ) : newArrivals.length === 0 ? (
            <div className="text-center py-12">
              <p>No recent items found. Please add some items first.</p>
            </div>
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {newArrivals.map((menuItem) => (
                <motion.div key={menuItem.id} variants={item}>
                  <Link href={`/menu/${menuItem.id}`}>
                    <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 group bg-card">
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={menuItem.imageUrl || "/placeholder.svg"}
                          alt={menuItem.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
                          New
                        </div>
                        {(menuItem.soldCount || 0) > 0 && (
                          <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
                            {menuItem.soldCount || 0} Sold
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg text-white">{menuItem.name}</h3>
                        <div className="flex items-center mt-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < Math.floor(menuItem.rating || 0) ? "fill-yellow-400 text-yellow-400" : "fill-muted stroke-muted-foreground"}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm ml-1 text-white">{(menuItem.rating || 0).toFixed(1)}</span>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          {menuItem.discount ? (
                            <>
                              <span className="font-bold text-lg text-white">
                                ${(menuItem.price * (1 - menuItem.discount.percentage / 100)).toFixed(2)}
                              </span>
                              <span className="text-sm text-muted-foreground line-through">
                                ${menuItem.price.toFixed(2)}
                              </span>
                            </>
                          ) : (
                            <span className="font-bold text-lg text-white">${menuItem.price.toFixed(2)}</span>
                          )}
                        </div>
                        <span className="text-sm text-primary hover:text-primary/80 transition-colors">
                          View
                        </span>
                      </CardFooter>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tighter">Popular Items</h2>
              <p className="text-muted-foreground">Our customers' favorites</p>
            </div>
            <Link href="/menu" className="flex items-center text-primary mt-4 md:mt-0 group">
              View all <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="mt-4">Loading popular items...</p>
            </div>
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {popularItems.map((menuItem) => (
                <motion.div key={menuItem.id} variants={item}>
                  <Link href={`/menu/${menuItem.id}`}>
                    <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 group">
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={menuItem.imageUrl || "/placeholder.svg"}
                          alt={menuItem.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {menuItem.soldCount || 0} Sold
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg">{menuItem.name}</h3>
                        <div className="flex items-center mt-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < Math.floor(menuItem.rating || 0) ? "fill-yellow-400 text-yellow-400" : "fill-muted stroke-muted-foreground"}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm ml-1">{(menuItem.rating || 0).toFixed(1)}</span>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex justify-between items-center">
                        {menuItem.discount ? (
                          <div>
                            <span className="font-bold">
                              ${(menuItem.price * (1 - menuItem.discount.percentage / 100)).toFixed(2)}
                            </span>
                            <span className="text-sm text-muted-foreground line-through ml-2">
                              ${menuItem.price.toFixed(2)}
                            </span>
                          </div>
                        ) : (
                          <span className="font-bold">${menuItem.price.toFixed(2)}</span>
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 bg-primary/5">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center space-y-4 md:space-y-6"
          >
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30 transition-colors">
              Limited Time Offer
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Get 20% Off Your First Order</h2>
            <p className="text-muted-foreground max-w-[600px] md:text-lg">
              Sign up today and receive a special discount on your first delivery. Experience our delicious menu at a
              special price.
            </p>
            <Button size="lg" className="mt-4 group">
              Order Now
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

