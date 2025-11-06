"use client"

import { useState, useEffect } from "react"
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore"
import { db } from "@/app/firebase"
import { ArrowUpDown, ChevronDown, MoreHorizontal, Plus, Search, Trash, Pencil } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface FoodItem {
  id: string
  name: string
  price: number
  category: string
  ingredients: string
  description: string
  discount: {
    type: string
    percentage: number
  } | null
  imageUrl: string
}

interface Discount {
  id: string
  name: string
  type: string
  percentage: number
  description: string
}

export default function FoodItemsPage() {
  const [items, setItems] = useState<FoodItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [newItem, setNewItem] = useState({
    name: "",
    price: "",
    category: "",
    ingredients: "",
    description: "",
    discount: "none",
    imageUrl: "",
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [discounts, setDiscounts] = useState<Discount[]>([])
  const [isEditMode, setIsEditMode] = useState(false)
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null)

  // Fetch items from Firebase
  const fetchItems = async () => {
    setLoading(true)
    try {
      const itemsCollection = collection(db, "items")
      const querySnapshot = await getDocs(itemsCollection)
      const itemsList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as FoodItem[]
      setItems(itemsList)
      setError(null)
    } catch (err) {
      console.error("Error fetching items:", err)
      setError("Failed to load items. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  // Fetch discounts from Firebase
  const fetchDiscounts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "discounts"))
      const discountList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Discount[]
      setDiscounts(discountList)
    } catch (error) {
      console.error("Error fetching discounts:", error)
    }
  }

  useEffect(() => {
    fetchItems()
    fetchDiscounts()
  }, [])

  // Add new item to Firebase or update existing item
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const itemsCollection = collection(db, "items")
      const selectedDiscount = discounts.find((d) => d.type === newItem.discount)

      const itemData = {
        name: newItem.name,
        price: parseFloat(newItem.price),
        category: newItem.category,
        ingredients: newItem.ingredients,
        description: newItem.description,
        imageUrl: newItem.imageUrl || "/placeholder.svg?height=80&width=80",
        discount:
          newItem.discount === "none"
            ? null
            : {
                type: newItem.discount,
                percentage: selectedDiscount?.percentage || 0,
              },
        createdAt: serverTimestamp(),
        rating: 4.5,
        soldCount: 0,
      }

      if (isEditMode && editingItem) {
        // Update existing item
        await updateDoc(doc(db, "items", editingItem.id), itemData)
      } else {
        // Create new item
        const docRef = await addDoc(itemsCollection, itemData)
        if (!docRef.id) throw new Error("Failed to add item")
      }

      setNewItem({ name: "", price: "", category: "", ingredients: "", description: "", discount: "none", imageUrl: "" })
      setIsEditMode(false)
      setEditingItem(null)
      await fetchItems()
      setIsDialogOpen(false)
      setError(null)
    } catch (err) {
      console.error("Error saving item:", err)
      setError("Failed to save item. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Delete item from Firebase
  const handleDelete = async (id: string) => {
    try {
      const itemDoc = doc(db, "items", id)
      await deleteDoc(itemDoc)
      await fetchItems()
      setError(null)
    } catch (err) {
      console.error("Error deleting item:", err)
      setError("Failed to delete item. Please try again.")
    }
  }

  // Handle edit item
  const handleEdit = (item: FoodItem) => {
    setEditingItem(item)
    setNewItem({
      name: item.name,
      price: item.price.toString(),
      category: item.category,
      ingredients: item.ingredients,
      description: item.description,
      discount: item.discount?.type || "none",
      imageUrl: item.imageUrl,
    })
    setIsDialogOpen(true)
    setIsEditMode(true)
  }

  // Extract form component to avoid duplication
  const ItemForm = (
    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Name
        </Label>
        <Input
          id="name"
          value={newItem.name}
          onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          className="col-span-3"
          required
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="price" className="text-right">
          Price
        </Label>
        <Input
          id="price"
          type="number"
          step="0.01"
          value={newItem.price}
          onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
          className="col-span-3"
          required
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="category" className="text-right">
          Category
        </Label>
        <Select
          onValueChange={(value) => setNewItem({ ...newItem, category: value })}
          value={newItem.category}
        >
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="burgers">Burgers</SelectItem>
            <SelectItem value="pizza">Pizza</SelectItem>
            <SelectItem value="pasta">Pasta</SelectItem>
            <SelectItem value="salads">Salads</SelectItem>
            <SelectItem value="desserts">Desserts</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-4 items-start gap-4">
        <Label htmlFor="ingredients" className="text-right pt-2">
          Ingredients
        </Label>
        <Textarea
          id="ingredients"
          value={newItem.ingredients}
          onChange={(e) => setNewItem({ ...newItem, ingredients: e.target.value })}
          className="col-span-3"
          placeholder="Enter ingredients"
          required
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="discount" className="text-right">
          Discount
        </Label>
        <Select
          onValueChange={(value) => setNewItem({ ...newItem, discount: value })}
          value={newItem.discount}
        >
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select discount category (optional)" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            {discounts.map((discount) => (
              <SelectItem key={discount.id} value={discount.type}>
                {discount.name} ({discount.percentage}%)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="imageUrl" className="text-right">
          Image URL
        </Label>
        <Input
          id="imageUrl"
          type="url"
          placeholder="https://example.com/image.jpg"
          value={newItem.imageUrl}
          onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
          className="col-span-3"
        />
      </div>
      {newItem.imageUrl && (
        <div className="grid grid-cols-4 items-center gap-4">
          <div className="text-right">Preview</div>
          <div className="col-span-3">
            <Image
              src={newItem.imageUrl}
              alt="Preview"
              width={100}
              height={100}
              className="rounded-md object-cover"
              onError={(e) => {
                const img = e.target as HTMLImageElement
                img.src = "/placeholder.svg?height=80&width=80"
              }}
            />
          </div>
        </div>
      )}
      <div className="grid grid-cols-4 items-start gap-4">
        <Label htmlFor="description" className="text-right pt-2">
          Description
        </Label>
        <Textarea
          id="description"
          value={newItem.description}
          onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
          className="col-span-3"
          required
        />
      </div>
      <DialogFooter>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : isEditMode ? "Update Item" : "Save Item"}
        </Button>
      </DialogFooter>
    </form>
  )

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Food Items</h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{isEditMode ? "Edit Food Item" : "Add New Food Item"}</DialogTitle>
              <DialogDescription>
                {isEditMode ? "Update the details of this food item." : "Fill in the details to add a new food item to your menu."}
              </DialogDescription>
            </DialogHeader>
            {ItemForm}
          </DialogContent>
        </Dialog>
      </div>

      {error ? (
        <div className="text-center py-8 text-red-500">Error: {error}</div>
      ) : loading ? (
        <div className="text-center py-8">Loading items...</div>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search items..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Categories
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>All Categories</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Burgers</DropdownMenuItem>
                <DropdownMenuItem>Pizza</DropdownMenuItem>
                <DropdownMenuItem>Pasta</DropdownMenuItem>
                <DropdownMenuItem>Salads</DropdownMenuItem>
                <DropdownMenuItem>Desserts</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline">
              Discount
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedItems.length === items.length && items.length > 0}
                      onCheckedChange={() =>
                        setSelectedItems(selectedItems.length === items.length ? [] : items.map((item) => item.id))
                      }
                      aria-label="Select all"
                    />
                  </TableHead>
                  <TableHead className="w-20">Image</TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Name</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Price</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>
                    <div className="flex items-center space-x-1">
                      <span>Ingredients</span>
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center">
                      No items found.
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={() =>
                            setSelectedItems((prev) =>
                              prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id],
                            )
                          }
                          aria-label={`Select ${item.name}`}
                        />
                      </TableCell>
                      <TableCell>
                        <Image
                          src={item.imageUrl || "/placeholder.svg"}
                          alt={item.name}
                          width={40}
                          height={40}
                          className="rounded-md object-cover"
                          onError={(e) => {
                            const img = e.target as HTMLImageElement
                            img.src = "/placeholder.svg?height=80&width=80"
                          }}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>${item.price.toFixed(2)}</TableCell>
                      <TableCell>{item.ingredients}</TableCell>
                      <TableCell>
                        {item.discount ? (
                          <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                            {item.discount.type} ({item.discount.percentage}%)
                          </span>
                        ) : (
                          <span className="text-muted-foreground">None</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleEdit(item)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDelete(item.id)}>
                              <Trash className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </>
      )}
    </div>
  )
}

