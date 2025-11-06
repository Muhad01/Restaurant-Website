"use client"

import type React from "react"

import { useState } from "react"
import { ArrowUpDown, ChevronDown, MoreHorizontal, Plus, Search, Trash, Pencil, Save } from "lucide-react"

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [editingItem, setEditingItem] = useState<string | null>(null)
  const [editedValues, setEditedValues] = useState<Record<string, any>>({})
  const { toast } = useToast()

  // Mock inventory data
  const [inventoryItems, setInventoryItems] = useState([
    {
      id: "1",
      name: "Chicken Breast",
      category: "Meat",
      quantity: 45,
      unit: "kg",
      status: "In Stock",
      lastUpdated: "2023-07-01",
    },
    {
      id: "2",
      name: "Flour",
      category: "Dry Goods",
      quantity: 30,
      unit: "kg",
      status: "In Stock",
      lastUpdated: "2023-07-02",
    },
    {
      id: "3",
      name: "Tomatoes",
      category: "Vegetables",
      quantity: 25,
      unit: "kg",
      status: "In Stock",
      lastUpdated: "2023-07-03",
    },
    {
      id: "4",
      name: "Cheese",
      category: "Dairy",
      quantity: 15,
      unit: "kg",
      status: "Low Stock",
      lastUpdated: "2023-07-01",
    },
    {
      id: "5",
      name: "Beef",
      category: "Meat",
      quantity: 50,
      unit: "kg",
      status: "In Stock",
      lastUpdated: "2023-07-02",
    },
    {
      id: "6",
      name: "Olive Oil",
      category: "Oils",
      quantity: 20,
      unit: "liters",
      status: "In Stock",
      lastUpdated: "2023-07-03",
    },
    {
      id: "7",
      name: "Lettuce",
      category: "Vegetables",
      quantity: 0,
      unit: "kg",
      status: "Out of Stock",
      lastUpdated: "2023-07-01",
    },
    {
      id: "8",
      name: "Chocolate",
      category: "Desserts",
      quantity: 10,
      unit: "kg",
      status: "Low Stock",
      lastUpdated: "2023-07-02",
    },
  ])

  // Filter items based on search query
  const filteredItems = inventoryItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const toggleAllSelection = () => {
    setSelectedItems(selectedItems.length === filteredItems.length ? [] : filteredItems.map((item) => item.id))
  }

  const handleEditItem = (itemId: string) => {
    const item = inventoryItems.find((item) => item.id === itemId)
    if (item) {
      setEditingItem(itemId)
      setEditedValues(item)
    }
  }

  const handleSaveEdit = (itemId: string) => {
    setInventoryItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              ...editedValues,
              lastUpdated: new Date().toISOString().split("T")[0],
              status: getStatus(editedValues.quantity),
            }
          : item,
      ),
    )
    setEditingItem(null)

    toast({
      title: "Inventory updated",
      description: `${editedValues.name} has been updated successfully.`,
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, itemId: string) => {
    const { name, value } = e.target
    setEditedValues((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Number.parseInt(value) || 0 : value,
    }))
  }

  const getStatus = (quantity: number) => {
    if (quantity <= 0) return "Out of Stock"
    if (quantity <= 15) return "Low Stock"
    return "In Stock"
  }

  const handleAddItem = (newItem: any) => {
    const id = (inventoryItems.length + 1).toString()
    const status = getStatus(newItem.quantity)

    setInventoryItems((prev) => [
      ...prev,
      {
        id,
        name: newItem.name,
        category: newItem.category,
        quantity: Number.parseInt(newItem.quantity),
        unit: newItem.unit,
        status,
        lastUpdated: new Date().toISOString().split("T")[0],
      },
    ])

    toast({
      title: "Item added",
      description: `${newItem.name} has been added to inventory.`,
    })
  }

  const handleDeleteItem = (itemId: string) => {
    setInventoryItems((prev) => prev.filter((item) => item.id !== itemId))

    toast({
      title: "Item deleted",
      description: "The inventory item has been deleted.",
    })
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add Inventory Item</DialogTitle>
              <DialogDescription>Add a new ingredient or supply to your inventory.</DialogDescription>
            </DialogHeader>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const formData = new FormData(e.currentTarget)
                const newItem = {
                  name: formData.get("name") as string,
                  category: formData.get("category") as string,
                  quantity: formData.get("quantity") as string,
                  unit: formData.get("unit") as string,
                }
                handleAddItem(newItem)
                e.currentTarget.reset()
                document.querySelector("[data-dialog-close]")?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
              }}
            >
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input id="name" name="name" placeholder="Ingredient name" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">
                    Category
                  </Label>
                  <Select name="category" defaultValue="Meat">
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Meat">Meat</SelectItem>
                      <SelectItem value="Vegetables">Vegetables</SelectItem>
                      <SelectItem value="Dairy">Dairy</SelectItem>
                      <SelectItem value="Dry Goods">Dry Goods</SelectItem>
                      <SelectItem value="Oils">Oils</SelectItem>
                      <SelectItem value="Desserts">Desserts</SelectItem>
                      <SelectItem value="Spices">Spices</SelectItem>
                      <SelectItem value="Beverages">Beverages</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="quantity" className="text-right">
                    Quantity
                  </Label>
                  <Input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="0"
                    placeholder="0"
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="unit" className="text-right">
                    Unit
                  </Label>
                  <Select name="unit" defaultValue="kg">
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kilograms (kg)</SelectItem>
                      <SelectItem value="g">Grams (g)</SelectItem>
                      <SelectItem value="liters">Liters</SelectItem>
                      <SelectItem value="ml">Milliliters (ml)</SelectItem>
                      <SelectItem value="units">Units</SelectItem>
                      <SelectItem value="pcs">Pieces</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add to Inventory</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search inventory..."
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
            <DropdownMenuItem>Meat</DropdownMenuItem>
            <DropdownMenuItem>Vegetables</DropdownMenuItem>
            <DropdownMenuItem>Dairy</DropdownMenuItem>
            <DropdownMenuItem>Dry Goods</DropdownMenuItem>
            <DropdownMenuItem>Oils</DropdownMenuItem>
            <DropdownMenuItem>Desserts</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline">
          Status
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedItems.length === filteredItems.length && filteredItems.length > 0}
                  onCheckedChange={toggleAllSelection}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead>
                <div className="flex items-center space-x-1">
                  <span>Name</span>
                  <ArrowUpDown className="h-4 w-4" />
                </div>
              </TableHead>
              <TableHead>Category</TableHead>
              <TableHead>
                <div className="flex items-center space-x-1">
                  <span>Quantity</span>
                  <ArrowUpDown className="h-4 w-4" />
                </div>
              </TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  No items found.
                </TableCell>
              </TableRow>
            ) : (
              filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={() => toggleItemSelection(item.id)}
                      aria-label={`Select ${item.name}`}
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    {editingItem === item.id ? (
                      <Input name="name" value={editedValues.name} onChange={(e) => handleInputChange(e, item.id)} />
                    ) : (
                      item.name
                    )}
                  </TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Select
                        value={editedValues.category}
                        onValueChange={(value) => setEditedValues((prev) => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Meat">Meat</SelectItem>
                          <SelectItem value="Vegetables">Vegetables</SelectItem>
                          <SelectItem value="Dairy">Dairy</SelectItem>
                          <SelectItem value="Dry Goods">Dry Goods</SelectItem>
                          <SelectItem value="Oils">Oils</SelectItem>
                          <SelectItem value="Desserts">Desserts</SelectItem>
                          <SelectItem value="Spices">Spices</SelectItem>
                          <SelectItem value="Beverages">Beverages</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      item.category
                    )}
                  </TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Input
                        name="quantity"
                        type="number"
                        min="0"
                        value={editedValues.quantity}
                        onChange={(e) => handleInputChange(e, item.id)}
                      />
                    ) : (
                      item.quantity
                    )}
                  </TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Select
                        value={editedValues.unit}
                        onValueChange={(value) => setEditedValues((prev) => ({ ...prev, unit: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">Kilograms (kg)</SelectItem>
                          <SelectItem value="g">Grams (g)</SelectItem>
                          <SelectItem value="liters">Liters</SelectItem>
                          <SelectItem value="ml">Milliliters (ml)</SelectItem>
                          <SelectItem value="units">Units</SelectItem>
                          <SelectItem value="pcs">Pieces</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      item.unit
                    )}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.status === "In Stock"
                          ? "bg-green-100 text-green-800"
                          : item.status === "Low Stock"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </TableCell>
                  <TableCell>{item.lastUpdated}</TableCell>
                  <TableCell>
                    {editingItem === item.id ? (
                      <Button variant="ghost" size="icon" onClick={() => handleSaveEdit(item.id)}>
                        <Save className="h-4 w-4" />
                        <span className="sr-only">Save</span>
                      </Button>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleEditItem(item.id)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteItem(item.id)}>
                            <Trash className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

