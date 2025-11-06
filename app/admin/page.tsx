"use client"

import { ArrowDown, ArrowUp, DollarSign, Package, ShoppingCart, Users } from "lucide-react"
import Link from "next/link"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { InventoryStats } from "@/components/inventory-stats"

export default function AdminDashboard() {
  // Mock data for charts
  const salesData = [
    { name: "Jan", value: 2400 },
    { name: "Feb", value: 1398 },
    { name: "Mar", value: 9800 },
    { name: "Apr", value: 3908 },
    { name: "May", value: 4800 },
    { name: "Jun", value: 3800 },
    { name: "Jul", value: 4300 },
  ]

  const inventoryData = [
    { name: "Burgers", inStock: 65, sold: 35 },
    { name: "Pizza", inStock: 45, sold: 55 },
    { name: "Pasta", inStock: 70, sold: 30 },
    { name: "Salads", inStock: 80, sold: 20 },
    { name: "Desserts", inStock: 30, sold: 70 },
  ]

  const revenueData = [
    { name: "Jan", revenue: 4000, expenses: 2400, profit: 1600 },
    { name: "Feb", revenue: 3000, expenses: 1398, profit: 1602 },
    { name: "Mar", revenue: 9000, expenses: 5800, profit: 3200 },
    { name: "Apr", revenue: 5000, expenses: 3908, profit: 1092 },
    { name: "May", revenue: 8000, expenses: 4800, profit: 3200 },
    { name: "Jun", revenue: 6000, expenses: 3800, profit: 2200 },
    { name: "Jul", revenue: 7000, expenses: 4300, profit: 2700 },
  ]

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid gap-6">
        <InventoryStats />
      </div>
    </div>
  )
}

