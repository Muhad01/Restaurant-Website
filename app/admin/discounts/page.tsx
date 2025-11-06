"use client"

import { useState, useEffect } from "react"
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore"
import { db } from "@/app/firebase"
import { Plus, Trash, Check, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const formatTime = (time: string) => {
  return new Date(`1970-01-01T${time}`).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
}

const isTimeInRange = (startTime: string, endTime: string, currentTime: string) => {
  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);
  const [currentHour, currentMinute] = currentTime.split(':').map(Number);

  const start = startHour * 60 + startMinute;
  const end = endHour * 60 + endMinute;
  const current = currentHour * 60 + currentMinute;

  return end > start 
    ? current >= start && current <= end
    : current >= start || current <= end;
}

const checkDiscountValidity = (startTime: string, endTime: string): boolean => {
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  return isTimeInRange(startTime, endTime, currentTime);
}

interface Discount {
  id: string
  name: string
  type: string
  percentage: number
  description?: string // Make description optional
  startTime: string  // HH:mm format
  endTime: string    // HH:mm format
}

interface FoodItem {
  id: string
  name: string
  price: number
  category: string
  discount: {
    type: string
    percentage: number
    startTime: string
    endTime: string
  } | null
}

export default function DiscountsPage() {
  const [discounts, setDiscounts] = useState<Discount[]>([])
  const [loading, setLoading] = useState(true)
  const [newDiscount, setNewDiscount] = useState({
    name: "",
    type: "",
    percentage: "",
    description: "",
    startTime: "",
    endTime: ""
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [items, setItems] = useState<FoodItem[]>([])
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false)
  const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [editingDiscount, setEditingDiscount] = useState<Discount | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [activeDiscounts, setActiveDiscounts] = useState<Set<string>>(new Set());

  const fetchDiscounts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "discounts"))
      const discountList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Discount[]
      setDiscounts(discountList)
    } catch (error) {
      console.error("Error fetching discounts:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchItems = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "items"))
      const itemsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as FoodItem[]
      setItems(itemsList)
    } catch (error) {
      console.error("Error fetching items:", error)
    }
  }

  useEffect(() => {
    fetchDiscounts()
    fetchItems()
  }, [])

  // Reset search query when dialog opens/closes
  useEffect(() => {
    if (!isApplyDialogOpen) {
      setSearchQuery("")
    }
  }, [isApplyDialogOpen])

  // Add timer effect to check discount validity
  useEffect(() => {
    const timer = setInterval(() => {
      const active = new Set<string>();
      discounts.forEach(discount => {
        if (checkDiscountValidity(discount.startTime, discount.endTime)) {
          active.add(discount.id);
        }
      });
      setActiveDiscounts(active);
    }, 1000); // Check every second

    return () => clearInterval(timer);
  }, [discounts]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsDialogOpen(false) // Close dialog first to prevent flickering
    try {
      const discountData = {
        name: newDiscount.name,
        type: newDiscount.type.toUpperCase(),
        percentage: parseFloat(newDiscount.percentage),
        startTime: newDiscount.startTime,
        endTime: newDiscount.endTime,
        ...(newDiscount.description && { description: newDiscount.description }) // Only add description if it exists
      }
      await addDoc(collection(db, "discounts"), discountData)
      setNewDiscount({ name: "", type: "", percentage: "", description: "", startTime: "", endTime: "" })
      await fetchDiscounts()
    } catch (error) {
      console.error("Error adding discount:", error)
      setIsDialogOpen(true) // Reopen dialog if there's an error
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "discounts", id))
      fetchDiscounts()
    } catch (error) {
      console.error("Error deleting discount:", error)
    }
  }

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingDiscount) return
    
    setIsEditDialogOpen(false)
    try {
      const discountRef = doc(db, "discounts", editingDiscount.id)
      await updateDoc(discountRef, {
        name: editingDiscount.name,
        type: editingDiscount.type.toUpperCase(),
        percentage: editingDiscount.percentage,
        startTime: editingDiscount.startTime,
        endTime: editingDiscount.endTime,
        ...(editingDiscount.description && { description: editingDiscount.description })
      })
      await fetchDiscounts()
      setEditingDiscount(null)
    } catch (error) {
      console.error("Error updating discount:", error)
      setIsEditDialogOpen(true)
    }
  }

  const applyDiscountToItem = async (itemId: string, discount: Discount | null) => {
    try {
      if (discount && !checkDiscountValidity(discount.startTime, discount.endTime)) {
        alert(`This discount is only valid from ${formatTime(discount.startTime)} to ${formatTime(discount.endTime)}`);
        return;
      }

      const itemRef = doc(db, "items", itemId);
      await updateDoc(itemRef, {
        discount: discount ? {
          type: discount.type,
          percentage: discount.percentage,
          startTime: discount.startTime,
          endTime: discount.endTime
        } : null
      });
      await fetchItems();
    } catch (error) {
      console.error("Error applying discount:", error);
    }
  };

  const renderFilteredItems = () => {
    const filtered = items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return filtered.length === 0 ? (
      <TableRow>
        <TableCell colSpan={5} className="h-24 text-center">
          No items found.
        </TableCell>
      </TableRow>
    ) : (
      filtered.map((item) => (
        <TableRow key={item.id}>
          <TableCell>{item.name}</TableCell>
          <TableCell>{item.category}</TableCell>
          <TableCell>${item.price}</TableCell>
          <TableCell>
            {item.discount ? `${item.discount.type} (${item.discount.percentage}%)` : 'None'}
          </TableCell>
          <TableCell>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => applyDiscountToItem(
                item.id, 
                item.discount?.type === selectedDiscount?.type ? null : selectedDiscount!
              )}
            >
              {item.discount?.type === selectedDiscount?.type ? 'Remove' : 'Apply'}
            </Button>
          </TableCell>
        </TableRow>
      ))
    )
  }

  const ApplyDiscountDialog = ({ discount }: { discount: Discount }) => (
    <Dialog 
      open={isApplyDialogOpen} 
      onOpenChange={(open) => {
        if (!open) {
          setSearchQuery("")
          setIsApplyDialogOpen(false)
        }
      }}
    >
      <DialogContent 
        className="max-w-3xl"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Apply Discount: {discount.name} ({discount.percentage}%)</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by item name or category..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Current Discount</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {renderFilteredItems()}
            </TableBody>
          </Table>
        </div>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Discount Categories</h2>
        <Dialog 
          open={isDialogOpen} 
          onOpenChange={(open) => {
            setIsDialogOpen(open)
            if (!open) {
              // Reset form when dialog closes
              setNewDiscount({ name: "", type: "", percentage: "", description: "", startTime: "", endTime: "" })
            }
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Discount Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Discount Category</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newDiscount.name}
                  onChange={(e) => setNewDiscount({ ...newDiscount, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type (e.g., A, B, C)</Label>
                <Input
                  id="type"
                  value={newDiscount.type}
                  onChange={(e) => setNewDiscount({ ...newDiscount, type: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="percentage">Percentage</Label>
                <Input
                  id="percentage"
                  type="number"
                  min="0"
                  max="100"
                  value={newDiscount.percentage}
                  onChange={(e) => setNewDiscount({ ...newDiscount, percentage: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Input
                  id="description"
                  value={newDiscount.description}
                  onChange={(e) => setNewDiscount({ ...newDiscount, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={newDiscount.startTime}
                  onChange={(e) => setNewDiscount({ ...newDiscount, startTime: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={newDiscount.endTime}
                  onChange={(e) => setNewDiscount({ ...newDiscount, endTime: e.target.value })}
                  required
                />
              </div>
              <Button type="submit">Save Discount</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Percentage</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Start Time</TableHead>
              <TableHead>End Time</TableHead>
              <TableHead className="w-[200px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {discounts.map((discount) => (
              <TableRow key={discount.id} className={activeDiscounts.has(discount.id) ? "bg-green-50" : "bg-gray-50"}>
                <TableCell>{discount.name}</TableCell>
                <TableCell>{discount.type}</TableCell>
                <TableCell>{discount.percentage}%</TableCell>
                <TableCell>{discount.description}</TableCell>
                <TableCell>{formatTime(discount.startTime)}</TableCell>
                <TableCell>{formatTime(discount.endTime)}</TableCell>
                <TableCell className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedDiscount(discount)
                      setIsApplyDialogOpen(true)
                    }}
                    disabled={!activeDiscounts.has(discount.id)}
                  >
                    {activeDiscounts.has(discount.id) ? 'Apply to Items' : 'Not Active'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingDiscount(discount)
                      setIsEditDialogOpen(true)
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(discount.id)}
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {selectedDiscount && <ApplyDiscountDialog discount={selectedDiscount} />}

      <Dialog 
        open={isEditDialogOpen} 
        onOpenChange={(open) => {
          setIsEditDialogOpen(open)
          if (!open) setEditingDiscount(null)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Discount Category</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEdit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Name</Label>
              <Input
                id="edit-name"
                value={editingDiscount?.name || ''}
                onChange={(e) => setEditingDiscount(prev => 
                  prev ? {...prev, name: e.target.value} : prev
                )}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type">Type</Label>
              <Input
                id="edit-type"
                value={editingDiscount?.type || ''}
                onChange={(e) => setEditingDiscount(prev => 
                  prev ? {...prev, type: e.target.value} : prev
                )}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-percentage">Percentage</Label>
              <Input
                id="edit-percentage"
                type="number"
                min="0"
                max="100"
                value={editingDiscount?.percentage || ''}
                onChange={(e) => setEditingDiscount(prev => 
                  prev ? {...prev, percentage: parseFloat(e.target.value)} : prev
                )}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Input
                id="edit-description"
                value={editingDiscount?.description || ''}
                onChange={(e) => setEditingDiscount(prev => 
                  prev ? {...prev, description: e.target.value} : prev
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-startTime">Start Time</Label>
              <Input
                id="edit-startTime"
                type="time"
                value={editingDiscount?.startTime || ''}
                onChange={(e) => setEditingDiscount(prev => 
                  prev ? {...prev, startTime: e.target.value} : prev
                )}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-endTime">End Time</Label>
              <Input
                id="edit-endTime"
                type="time"
                value={editingDiscount?.endTime || ''}
                onChange={(e) => setEditingDiscount(prev => 
                  prev ? {...prev, endTime: e.target.value} : prev
                )}
                required
              />
            </div>
            <Button type="submit">Update Discount</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

