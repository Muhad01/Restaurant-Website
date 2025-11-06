// This is a mock database service
// In a real application, you would use a real database like Supabase, Neon, or Upstash

export type FoodItem = {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  inventory: number
  status: "In Stock" | "Low Stock" | "Out of Stock"
  discount: { type: string; percentage: number } | null
  ingredients: string[]
  nutritionalInfo: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  rating: number
  reviews: number
}

export type DiscountCategory = {
  id: string
  name: string
  percentage: number
  description: string
  itemCount: number
}

export type DiscountPeriod = {
  id: string
  name: string
  startDate: string
  endDate: string
  status: "Active" | "Upcoming" | "Scheduled" | "Expired"
  categories: string[]
}

export type Order = {
  id: string
  customerId: string
  items: {
    itemId: string
    quantity: number
    price: number
  }[]
  total: number
  status: "Pending" | "Processing" | "Completed" | "Cancelled"
  date: string
  deliveryMethod: "Delivery" | "Pickup"
  address?: string
}

export type User = {
  id: string
  name: string
  email: string
  role: "customer" | "admin"
  orders: string[]
}

// Mock database service
class Database {
  private foodItems: FoodItem[] = []
  private discountCategories: DiscountCategory[] = []
  private discountPeriods: DiscountPeriod[] = []
  private orders: Order[] = []
  private users: User[] = []

  // Food Items
  async getFoodItems(): Promise<FoodItem[]> {
    return this.foodItems
  }

  async getFoodItemById(id: string): Promise<FoodItem | null> {
    return this.foodItems.find((item) => item.id === id) || null
  }

  async createFoodItem(item: Omit<FoodItem, "id">): Promise<FoodItem> {
    const newItem = { ...item, id: Math.random().toString(36).substring(2, 9) }
    this.foodItems.push(newItem)
    return newItem
  }

  async updateFoodItem(id: string, data: Partial<FoodItem>): Promise<FoodItem | null> {
    const index = this.foodItems.findIndex((item) => item.id === id)
    if (index === -1) return null

    this.foodItems[index] = { ...this.foodItems[index], ...data }
    return this.foodItems[index]
  }

  async deleteFoodItem(id: string): Promise<boolean> {
    const initialLength = this.foodItems.length
    this.foodItems = this.foodItems.filter((item) => item.id !== id)
    return initialLength !== this.foodItems.length
  }

  // Discount Categories
  async getDiscountCategories(): Promise<DiscountCategory[]> {
    return this.discountCategories
  }

  async createDiscountCategory(category: Omit<DiscountCategory, "id">): Promise<DiscountCategory> {
    const newCategory = { ...category, id: Math.random().toString(36).substring(2, 9) }
    this.discountCategories.push(newCategory)
    return newCategory
  }

  // Discount Periods
  async getDiscountPeriods(): Promise<DiscountPeriod[]> {
    return this.discountPeriods
  }

  async createDiscountPeriod(period: Omit<DiscountPeriod, "id">): Promise<DiscountPeriod> {
    const newPeriod = { ...period, id: Math.random().toString(36).substring(2, 9) }
    this.discountPeriods.push(newPeriod)
    return newPeriod
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    return this.orders
  }

  async createOrder(order: Omit<Order, "id">): Promise<Order> {
    const newOrder = { ...order, id: Math.random().toString(36).substring(2, 9) }
    this.orders.push(newOrder)
    return newOrder
  }

  // Users
  async getUserById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null
  }

  async createUser(user: Omit<User, "id">): Promise<User> {
    const newUser = { ...user, id: Math.random().toString(36).substring(2, 9) }
    this.users.push(newUser)
    return newUser
  }
}

// Export a singleton instance
export const db = new Database()

