"use client"

import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/firebase/firebaseConfig"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

interface CategoryStats {
  name: string
  soldCount: number
}

export function InventoryStats() {
  const [loading, setLoading] = useState(true)
  const [categoryStats, setCategoryStats] = useState<CategoryStats[]>([])

  useEffect(() => {
    const fetchInventoryStats = async () => {
      try {
        const itemsCollection = collection(db, "items")
        const snapshot = await getDocs(itemsCollection)
        
        // Group items by category and sum their soldCount
        const stats = snapshot.docs.reduce((acc, doc) => {
          const data = doc.data()
          const category = data.category
          const soldCount = data.soldCount || 0

          if (!acc[category]) {
            acc[category] = { name: category, soldCount: 0 }
          }
          acc[category].soldCount += soldCount
          return acc
        }, {} as Record<string, CategoryStats>)

        // Convert to array and sort by category name
        const statsArray = Object.values(stats).sort((a, b) => 
          a.name.localeCompare(b.name)
        )

        setCategoryStats(statsArray)
      } catch (error) {
        console.error("Error fetching inventory stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchInventoryStats()
  }, [])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Inventory Status</CardTitle>
          <CardDescription>Loading sales data...</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Status</CardTitle>
        <CardDescription>Items sold by category</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryStats}>
              <XAxis
                dataKey="name"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#888888" }}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#888888" }}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                contentStyle={{ color: "#888888" }}
                labelStyle={{ color: "#888888" }}
              />
              <Bar
                dataKey="soldCount"
                fill="currentColor"
                radius={[4, 4, 0, 0]}
                className="fill-primary"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
} 