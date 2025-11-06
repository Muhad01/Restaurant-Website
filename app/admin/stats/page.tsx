"use client"

import { useState } from "react"
import { CalendarIcon, Download } from "lucide-react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

export default function StatsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [loading] = useState(false)
  const [error] = useState<string | null>(null)
  interface SalesDataItem {
    name: string;
    value: number;
    revenue: number;
    expenses: number;
    profit: number;
  }
  const [salesData] = useState<SalesDataItem[]>([
    { name: "Jan", value: 2400, revenue: 4000, expenses: 2400, profit: 1600 },
    { name: "Feb", value: 2200, revenue: 3000, expenses: 1398, profit: 1602 },
    { name: "Mar", value: 5200, revenue: 9000, expenses: 5800, profit: 3200 },
    { name: "Apr", value: 3000, revenue: 5000, expenses: 3908, profit: 1092 },
    { name: "May", value: 4800, revenue: 8000, expenses: 4800, profit: 3200 },
    { name: "Jun", value: 3800, revenue: 6000, expenses: 3800, profit: 2200 },
    { name: "Jul", value: 4300, revenue: 7000, expenses: 4300, profit: 2700 },
  ])
  interface InventoryDataItem {
    name: string;
    inStock: number;
    sold: number;
  }
  const [inventoryData] = useState<InventoryDataItem[]>([
    { name: "Burgers", inStock: 65, sold: 35 },
    { name: "Pizza", inStock: 45, sold: 55 },
    { name: "Pasta", inStock: 70, sold: 30 },
    { name: "Salads", inStock: 80, sold: 20 },
    { name: "Desserts", inStock: 30, sold: 70 },
  ])
  interface CategoryDataItem {
    name: string;
    value: number;
  }
  const [categoryData] = useState<CategoryDataItem[]>([
    { name: "Burgers", value: 35 },
    { name: "Pizza", value: 28 },
    { name: "Pasta", value: 20 },
    { name: "Salads", value: 10 },
    { name: "Desserts", value: 7 },
  ])
  const [revenueData] = useState<SalesDataItem[]>([
    { name: "Jan", revenue: 4000, expenses: 2400, profit: 1600, value: 2400 },
    { name: "Feb", revenue: 3000, expenses: 1398, profit: 1602, value: 2200 },
    { name: "Mar", revenue: 9000, expenses: 5800, profit: 3200, value: 5200 },
    { name: "Apr", revenue: 5000, expenses: 3908, profit: 1092, value: 3000 },
    { name: "May", revenue: 8000, expenses: 4800, profit: 3200, value: 4800 },
    { name: "Jun", revenue: 6000, expenses: 3800, profit: 2200, value: 3800 },
    { name: "Jul", revenue: 7000, expenses: 4300, profit: 2700, value: 4300 },
  ])


  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

  if (loading) {
    return <div className="flex-1 p-8 text-center">Loading statistics...</div>
  }

  if (error) {
    return <div className="flex-1 p-8 text-center text-red-500">Error: {error}</div>
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Statistics</h2>
        <div className="flex items-center gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                {date ? format(date, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
          <Select defaultValue="daily">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Select view" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Net Sales</CardTitle>
                <CardDescription>Monthly sales performance</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Gross Profit</CardTitle>
                <CardDescription>Monthly profit margins</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="profit" stroke="hsl(var(--secondary))" activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Gross Margin</CardTitle>
                <CardDescription>Profit percentage by month</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={revenueData.map((item) => ({
                      name: item.name,
                      margin: ((item.profit / item.revenue) * 100).toFixed(1),
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="margin" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Breakdown</CardTitle>
                <CardDescription>Revenue, expenses, and profit</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <CartesianGrid strokeDasharray="3 3" />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--primary))"
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                    <Area
                      type="monotone"
                      dataKey="profit"
                      stroke="hsl(var(--secondary))"
                      fillOpacity={1}
                      fill="url(#colorProfit)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sales by Category</CardTitle>
                <CardDescription>Distribution across food categories</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={150}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Status</CardTitle>
                <CardDescription>Current stock levels by category</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inventoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="inStock" name="In Stock" fill="hsl(var(--primary))" />
                    <Bar dataKey="sold" name="Sold" fill="hsl(var(--destructive))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Selling Items</CardTitle>
                <CardDescription>Items with highest sales volume</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={[
                      { name: "Classic Beef Burger", value: 124 },
                      { name: "Margherita Pizza", value: 98 },
                      { name: "Chocolate Lava Cake", value: 87 },
                      { name: "Caesar Salad", value: 65 },
                      { name: "Truffle Pasta", value: 54 },
                    ]}
                    margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" />
                    <Tooltip />
                    <Bar dataKey="value" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Inventory Turnover</CardTitle>
              <CardDescription>How quickly items are selling</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={[
                    { name: "Jan", burgers: 4.2, pizza: 3.8, pasta: 2.5, salads: 1.8, desserts: 5.2 },
                    { name: "Feb", burgers: 4.5, pizza: 3.9, pasta: 2.7, salads: 2.0, desserts: 5.0 },
                    { name: "Mar", burgers: 4.8, pizza: 4.2, pasta: 3.0, salads: 2.2, desserts: 5.5 },
                    { name: "Apr", burgers: 4.6, pizza: 4.0, pasta: 2.8, salads: 2.3, desserts: 5.3 },
                    { name: "May", burgers: 5.0, pizza: 4.3, pasta: 3.2, salads: 2.5, desserts: 5.8 },
                    { name: "Jun", burgers: 5.2, pizza: 4.5, pasta: 3.5, salads: 2.8, desserts: 6.0 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="burgers" stroke="#0088FE" />
                  <Line type="monotone" dataKey="pizza" stroke="#00C49F" />
                  <Line type="monotone" dataKey="pasta" stroke="#FFBB28" />
                  <Line type="monotone" dataKey="salads" stroke="#FF8042" />
                  <Line type="monotone" dataKey="desserts" stroke="#8884D8" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Visitors</CardTitle>
                <CardDescription>Monthly website visitors</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={salesData.map((item) => ({
                      name: item.name,
                      visitors: Math.floor(item.value / 10),
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="visitors" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Page Views</CardTitle>
                <CardDescription>Total page views by month</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={salesData.map((item) => ({
                      name: item.name,
                      views: Math.floor(item.value / 4),
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="views" fill="hsl(var(--secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Top Referrers</CardTitle>
                <CardDescription>Where your visitors come from</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { source: "Google", visits: 3245, percentage: 45 },
                    { source: "Direct", visits: 2187, percentage: 30 },
                    { source: "Instagram", visits: 1095, percentage: 15 },
                    { source: "Facebook", visits: 730, percentage: 10 },
                  ].map((referrer, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{referrer.source}</p>
                        <span className="text-sm font-medium">{referrer.visits}</span>
                      </div>
                      <div className="h-2 w-full bg-muted">
                        <div className="h-2 bg-primary" style={{ width: `${referrer.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Demographics</CardTitle>
                <CardDescription>Age distribution of customers</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { age: "18-24", value: 15 },
                      { age: "25-34", value: 35 },
                      { age: "35-44", value: 25 },
                      { age: "45-54", value: 15 },
                      { age: "55+", value: 10 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="age" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="hsl(var(--primary))">
                      {[
                        <Cell key="cell-0" fill="#0088FE" />,
                        <Cell key="cell-1" fill="#00C49F" />,
                        <Cell key="cell-2" fill="#FFBB28" />,
                        <Cell key="cell-3" fill="#FF8042" />,
                        <Cell key="cell-4" fill="#8884D8" />,
                      ]}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Frequency</CardTitle>
                <CardDescription>How often customers order</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: "First time", value: 30 },
                        { name: "Weekly", value: 15 },
                        { name: "Monthly", value: 25 },
                        { name: "Quarterly", value: 20 },
                        { name: "Yearly", value: 10 },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={150}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

