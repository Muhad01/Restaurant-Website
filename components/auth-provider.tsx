"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter, usePathname } from "next/navigation"
import { type User, getCurrentUser, isAdmin } from "@/lib/auth"

interface AuthContextType {
  user: User | null
  loading: boolean
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false,
})

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [adminStatus, setAdminStatus] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async () => {
      const currentUser = await getCurrentUser()
      setUser(currentUser)
      const status = await isAdmin()
      setAdminStatus(status)
      setLoading(false)

      // Handle protected routes after auth state is ready
      const isAdminRoute = pathname.startsWith("/admin")
      const isAuthRoute = pathname === "/login" || pathname === "/signup"

      if (currentUser && isAuthRoute) {
        router.push(currentUser.role === "admin" ? "/admin" : "/")
        return
      }

      if (currentUser && currentUser.role === "admin" && !isAdminRoute) {
        router.push("/admin")
        return
      }

      if (!currentUser && !isAuthRoute && pathname !== "/") {
        router.push("/login")
      } else if (currentUser && isAdminRoute && currentUser.role !== "admin") {
        router.push("/")
      }
    })
    return () => unsubscribe()
  }, [pathname, router])

  return <AuthContext.Provider value={{ user, loading, isAdmin: adminStatus }}>{children}</AuthContext.Provider>
}
