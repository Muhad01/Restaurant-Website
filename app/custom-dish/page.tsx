"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat, ArrowLeft, Loader2, ShoppingCart } from "lucide-react"
import Image from "next/image"

export default function CustomDishPage() {
  const router = useRouter()
  const [dishName, setDishName] = useState("")
  const [ingredients, setIngredients] = useState("")
  const [cookingInstructions, setCookingInstructions] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)



  const handleCook = async () => {
    if (!isFormValid) return;

    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate-dish-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dishName,
          ingredients,
          cookingInstructions,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setGeneratedImage(data.imageData);
        alert("Your custom dish image has been generated! 🍳");
      } else {
        alert("Failed to generate image: " + data.error);
      }
    } catch (error) {
      console.error("Error generating dish image:", error);
      alert("Failed to generate dish image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }

  const handleOrder = () => {
    if (!isFormValid) return;

    // Calculate price based on ingredients (simple estimation)
    const ingredientCount = ingredients.split('\n').filter(line => line.trim()).length;
    const basePrice = 12.99;
    const ingredientPrice = ingredientCount * 1.50;
    const totalPrice = basePrice + ingredientPrice;

    // Create URL parameters for the order summary page
    const orderParams = new URLSearchParams({
      dishName,
      ingredients,
      cookingInstructions,
      price: totalPrice.toFixed(2),
      orderTime: new Date().toLocaleString()
    });

    // Add image parameter if it exists
    if (generatedImage) {
      orderParams.set('image', generatedImage);
    }

    // Navigate to order summary page
    router.push(`/order-summary?${orderParams.toString()}`);
  }

  const isFormValid = dishName && ingredients && cookingInstructions

  return (
    <div className="container py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => router.back()}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </Button>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <ChefHat className="h-8 w-8" />
          Create Your Custom Dish
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle>Dish Image</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div 
                className={`border-2 border-dashed border-gray-300 rounded-lg text-center min-h-[500px] ${generatedImage ? '' : 'p-12 flex items-center justify-center'}`}
              >
                {generatedImage ? (
                  <div className="relative w-full h-full min-h-[500px] rounded-lg overflow-hidden">
                    <Image
                      src={generatedImage}
                      alt="Generated custom dish"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-sm px-3 py-2 rounded-full shadow-lg">
                      AI Generated
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          setGeneratedImage(null);
                        }}
                        className="text-sm shadow-lg"
                      >
                        Try Again
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 w-full">
                    <ChefHat className="h-20 w-20 mx-auto text-gray-400" />
                    <p className="text-gray-600 text-lg">Your AI-generated dish image will appear here</p>
                    <p className="text-sm text-blue-600 mt-3">Click "Cook" to generate an AI image!</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dish Information Form */}
        <Card>
          <CardHeader>
            <CardTitle>Dish Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Dish Name */}
            <div className="space-y-2">
              <Label htmlFor="dish-name">Dish Name</Label>
              <Input
                id="dish-name"
                placeholder="Enter your dish name"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
              />
            </div>

            {/* Ingredients */}
            <div className="space-y-2">
              <Label htmlFor="ingredients">Ingredients</Label>
              <Textarea
                id="ingredients"
                placeholder="List all ingredients needed for your dish&#10;Example:&#10;- 2 cups flour&#10;- 1 egg&#10;- 1 cup milk"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                rows={6}
              />
            </div>

            {/* Cooking Instructions */}
            <div className="space-y-2">
              <Label htmlFor="cooking-instructions">How to Cook</Label>
              <Textarea
                id="cooking-instructions"
                placeholder="Describe the step-by-step cooking process&#10;Example:&#10;1. Mix flour and milk&#10;2. Add egg and stir&#10;3. Cook on medium heat for 5 minutes"
                value={cookingInstructions}
                onChange={(e) => setCookingInstructions(e.target.value)}
                rows={6}
              />
            </div>


          </CardContent>
        </Card>
      </div>

      {/* Cook and Order Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <Button
          size="lg"
          onClick={handleCook}
          disabled={!isFormValid || isGenerating}
          className="px-8 py-3 text-lg font-semibold flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating Image...
            </>
          ) : (
            <>
              <ChefHat className="h-5 w-5" />
              Cook This Dish!
            </>
          )}
        </Button>

        <Button
          size="lg"
          variant="outline"
          onClick={handleOrder}
          disabled={!isFormValid}
          className="px-8 py-3 text-lg font-semibold flex items-center gap-2"
        >
          <ShoppingCart className="h-5 w-5" />
          Order
        </Button>
      </div>

      {!isFormValid && (
        <p className="text-center text-sm text-muted-foreground mt-2">
          Please fill in dish name, ingredients, and cooking instructions to generate your dish image
        </p>
      )}

      {isGenerating && (
        <p className="text-center text-sm text-blue-600 mt-2">
          🤖 AI is creating a beautiful image of your dish... This may take a moment!
        </p>
      )}
    </div>
  )
} 