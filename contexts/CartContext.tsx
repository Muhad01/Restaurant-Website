"use client"

import { createContext, useContext, useEffect, useState, useLayoutEffect } from "react"
import { auth, db } from "@/firebase/firebaseConfig"
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore"
import { onAuthStateChanged } from "firebase/auth"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"

type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  imageUrl: string
  discount?: {
    percentage: number
  }
}

interface CartContextType {
  items: CartItem[]
  addToCart: (item: CartItem) => Promise<void>
  removeFromCart: (itemId: string) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  clearCart: () => Promise<void>
  loading: boolean
  subtotal: number
  total: number
  isAuthenticated: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)
  const { toast } = useToast()
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Handle hydration
  useLayoutEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserId(user?.uid || null)
      setIsAuthenticated(!!user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [mounted])

  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const price = item.discount
      ? item.price * (1 - item.discount.percentage / 100)
      : item.price
    return sum + price * item.quantity
  }, 0)

  const total = subtotal + subtotal * 0.08 + (items.length > 0 ? 2.99 : 0)

  const getCartRef = () => {
    if (!userId) {
      throw new Error("User not authenticated")
    }
    return doc(db, "carts", userId)
  }

  const addToCart = async (newItem: CartItem) => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please sign in to add items to your cart",
        variant: "destructive",
      })
      router.push("/auth/signin")
      return
    }

    try {
      const cartRef = getCartRef()
      const cartDoc = await getDoc(cartRef)
      
      let updatedItems: CartItem[]
      
      if (cartDoc.exists()) {
        const existingItems = cartDoc.data().items as CartItem[]
        const existingItemIndex = existingItems.findIndex(item => item.id === newItem.id)
        
        if (existingItemIndex > -1) {
          // Update quantity if item exists
          updatedItems = existingItems.map((item, index) => 
            index === existingItemIndex 
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item
          )
        } else {
          // Add new item if it doesn't exist
          updatedItems = [...existingItems, newItem]
        }
      } else {
        // Create new cart if it doesn't exist
        updatedItems = [newItem]
      }
      
      await setDoc(cartRef, {
        items: updatedItems,
        updatedAt: serverTimestamp(),
        userId: userId
      })
      
      toast({
        title: "Added to cart",
        description: `${newItem.name} has been added to your cart.`,
      })
    } catch (error) {
      console.error("Error adding to cart:", error)
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive",
      })
    }
  }

  const removeFromCart = async (itemId: string) => {
    if (!isAuthenticated) return

    try {
      const cartRef = getCartRef()
      const updatedItems = items.filter(item => item.id !== itemId)
      await setDoc(cartRef, {
        items: updatedItems,
        updatedAt: serverTimestamp(),
        userId: userId
      })
      
      toast({
        title: "Item removed",
        description: "Item has been removed from your cart.",
      })
    } catch (error) {
      console.error("Error removing from cart:", error)
      toast({
        title: "Error",
        description: "Failed to remove item from cart",
        variant: "destructive",
      })
    }
  }

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!isAuthenticated) return

    try {
      const cartRef = getCartRef()
      const updatedItems = items.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
      await setDoc(cartRef, {
        items: updatedItems,
        updatedAt: serverTimestamp(),
        userId: userId
      })
    } catch (error) {
      console.error("Error updating quantity:", error)
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive",
      })
    }
  }

  const clearCart = async () => {
    if (!isAuthenticated) return

    try {
      const cartRef = getCartRef()
      await setDoc(cartRef, {
        items: [],
        updatedAt: serverTimestamp(),
        userId: userId
      })
      setItems([])
    } catch (error) {
      console.error("Error clearing cart:", error)
      toast({
        title: "Error",
        description: "Failed to clear cart",
        variant: "destructive",
      })
      throw error
    }
  }

  // Sync with Firestore
  useEffect(() => {
    if (!mounted || !userId) {
      setItems([])
      return
    }

    const cartRef = doc(db, "carts", userId)
    const unsubscribe = onSnapshot(cartRef, (doc) => {
      if (doc.exists()) {
        setItems(doc.data().items || [])
      } else {
        setItems([])
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [userId, mounted])

  // Don't render children until after hydration
  if (!mounted) {
    return null
  }

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    loading,
    subtotal,
    total,
    isAuthenticated
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}



