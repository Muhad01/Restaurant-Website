"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { CreditCard, Smartphone, DollarSign, Building, AlertCircle } from "lucide-react"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface PaymentMethodsProps {
  selectedMethod: string
  onMethodChange: (method: string) => void
}

export function PaymentMethods({ selectedMethod, onMethodChange }: PaymentMethodsProps) {
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
  })
  const [cardType, setCardType] = useState<string | null>(null)

  // Detect card type based on first digits
  const detectCardType = (cardNumber: string) => {
    const visaRegex = /^4/
    const mastercardRegex = /^5[1-5]/
    const amexRegex = /^3[47]/

    if (visaRegex.test(cardNumber)) {
      return "visa"
    } else if (mastercardRegex.test(cardNumber)) {
      return "mastercard"
    } else if (amexRegex.test(cardNumber)) {
      return "amex"
    }
    return null
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").substring(0, 16)

    // Format with spaces every 4 digits
    const formattedValue = value.replace(/(\d{4})(?=\d)/g, "$1 ")

    setCardDetails({ ...cardDetails, cardNumber: formattedValue })
    setCardType(detectCardType(value))
  }

  return (
    <div className="space-y-6">
      <RadioGroup value={selectedMethod} onValueChange={onMethodChange} className="space-y-4">
        {/* SadaPay */}
        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <RadioGroupItem value="sadapay" id="sadapay" />
          <Label htmlFor="sadapay" className="flex items-center cursor-pointer w-full">
            <div className="h-10 w-10 bg-[#FF5A5F] rounded-md flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xs">SP</span>
            </div>
            <div className="flex-1">
              <p className="font-medium">SadaPay</p>
              <p className="text-sm text-muted-foreground">Fast and secure payments with SadaPay</p>
            </div>
            <div className="ml-auto">
              <Image
                src="/placeholder.svg?height=30&width=60"
                alt="SadaPay"
                width={60}
                height={30}
                className="opacity-70"
              />
            </div>
          </Label>
        </div>

        {/* Credit Card */}
        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <RadioGroupItem value="credit-card" id="credit-card" />
          <Label htmlFor="credit-card" className="flex items-center cursor-pointer w-full">
            <div className="h-10 w-10 bg-blue-500 rounded-md flex items-center justify-center mr-3">
              <CreditCard className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Credit / Debit Card</p>
              <p className="text-sm text-muted-foreground">Pay with Visa, Mastercard, or American Express</p>
            </div>
            <div className="flex space-x-1 ml-auto">
              <Image
                src="/placeholder.svg?height=30&width=40"
                alt="Visa"
                width={40}
                height={30}
                className="opacity-70"
              />
              <Image
                src="/placeholder.svg?height=30&width=40"
                alt="Mastercard"
                width={40}
                height={30}
                className="opacity-70"
              />
              <Image
                src="/placeholder.svg?height=30&width=40"
                alt="Amex"
                width={40}
                height={30}
                className="opacity-70"
              />
            </div>
          </Label>
        </div>

        {/* Mobile Banking */}
        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <RadioGroupItem value="mobile-banking" id="mobile-banking" />
          <Label htmlFor="mobile-banking" className="flex items-center cursor-pointer w-full">
            <div className="h-10 w-10 bg-green-500 rounded-md flex items-center justify-center mr-3">
              <Smartphone className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Mobile Banking</p>
              <p className="text-sm text-muted-foreground">Pay directly from your mobile banking app</p>
            </div>
            <div className="ml-auto">
              <Image
                src="/placeholder.svg?height=30&width=60"
                alt="Mobile Banking"
                width={60}
                height={30}
                className="opacity-70"
              />
            </div>
          </Label>
        </div>

        {/* Bank Transfer */}
        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <RadioGroupItem value="bank-transfer" id="bank-transfer" />
          <Label htmlFor="bank-transfer" className="flex items-center cursor-pointer w-full">
            <div className="h-10 w-10 bg-purple-500 rounded-md flex items-center justify-center mr-3">
              <Building className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Bank Transfer</p>
              <p className="text-sm text-muted-foreground">Pay via direct bank transfer</p>
            </div>
            <div className="ml-auto">
              <Image
                src="/placeholder.svg?height=30&width=60"
                alt="Bank Transfer"
                width={60}
                height={30}
                className="opacity-70"
              />
            </div>
          </Label>
        </div>

        {/* Cash on Delivery */}
        <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <RadioGroupItem value="cash" id="cash" />
          <Label htmlFor="cash" className="flex items-center cursor-pointer w-full">
            <div className="h-10 w-10 bg-amber-500 rounded-md flex items-center justify-center mr-3">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Cash on Delivery</p>
              <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
            </div>
          </Label>
        </div>
      </RadioGroup>

      {/* Credit Card Form */}
      {selectedMethod === "credit-card" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 space-y-4 border-t pt-4"
        >
          <div className="space-y-2">
            <Label htmlFor="card-number">Card Number</Label>
            <div className="relative">
              <Input
                id="card-number"
                placeholder="1234 5678 9012 3456"
                value={cardDetails.cardNumber}
                onChange={handleCardNumberChange}
              />
              {cardType && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="h-6 w-10 bg-muted rounded flex items-center justify-center">
                    <span className="text-xs font-medium">{cardType.toUpperCase()}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="card-holder">Cardholder Name</Label>
            <Input
              id="card-holder"
              placeholder="John Doe"
              value={cardDetails.cardHolder}
              onChange={(e) => setCardDetails({ ...cardDetails, cardHolder: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2 col-span-2">
              <Label>Expiry Date</Label>
              <div className="flex gap-2">
                <Select
                  value={cardDetails.expiryMonth}
                  onValueChange={(value) => setCardDetails({ ...cardDetails, expiryMonth: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="MM" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => {
                      const month = i + 1
                      return (
                        <SelectItem key={month} value={month.toString().padStart(2, "0")}>
                          {month.toString().padStart(2, "0")}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
                <Select
                  value={cardDetails.expiryYear}
                  onValueChange={(value) => setCardDetails({ ...cardDetails, expiryYear: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="YY" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 10 }, (_, i) => {
                      const year = new Date().getFullYear() + i
                      return (
                        <SelectItem key={year} value={year.toString().slice(-2)}>
                          {year.toString().slice(-2)}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                placeholder="123"
                maxLength={4}
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, "") })}
              />
            </div>
          </div>
          <Alert className="bg-blue-50 text-blue-800 border-blue-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Your card details are encrypted and secure. We never store your full card information.
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* SadaPay Instructions */}
      {selectedMethod === "sadapay" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 space-y-4 border-t pt-4"
        >
          <Alert className="bg-[#FFF0F0] text-[#FF5A5F] border-[#FFCCCF]">
            <AlertDescription>You will be redirected to SadaPay to complete your payment securely.</AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Mobile Banking Instructions */}
      {selectedMethod === "mobile-banking" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 space-y-4 border-t pt-4"
        >
          <div className="space-y-2">
            <Label htmlFor="mobile-number">Mobile Number</Label>
            <Input id="mobile-number" placeholder="Enter your registered mobile number" />
          </div>
          <Alert className="bg-green-50 text-green-800 border-green-200">
            <AlertDescription>
              You will receive a notification in your mobile banking app to approve the payment.
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Bank Transfer Instructions */}
      {selectedMethod === "bank-transfer" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 space-y-4 border-t pt-4"
        >
          <div className="p-4 border rounded-md bg-muted/30">
            <h3 className="font-medium mb-2">Bank Transfer Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Account Name:</span>
                <span className="font-medium">Gourmet Restaurant</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Account Number:</span>
                <span className="font-medium">1234567890</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bank Name:</span>
                <span className="font-medium">National Bank</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">IBAN:</span>
                <span className="font-medium">PK36NBPA0123456789012345</span>
              </div>
            </div>
          </div>
          <Alert className="bg-purple-50 text-purple-800 border-purple-200">
            <AlertDescription>
              Please include your order number in the payment reference. Your order will be processed once payment is
              confirmed.
            </AlertDescription>
          </Alert>
        </motion.div>
      )}
    </div>
  )
}

