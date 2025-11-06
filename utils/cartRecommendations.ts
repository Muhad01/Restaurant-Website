interface MenuItem {
  id: string
  name: string
  category: string
  price: number
  soldCount: number
  ingredients?: string[]
}

interface CartItem extends MenuItem {
  quantity: number
}

interface ItemAffinity {
  itemId: string
  score: number
}

interface RecommendationResult {
  itemId: string
  score: number
  reason: string
}

export class CartRecommendationEngine {
  private itemAffinityMatrix: Map<string, ItemAffinity[]>
  private menuItems: Map<string, MenuItem>

  constructor(items: MenuItem[]) {
    this.itemAffinityMatrix = new Map()
    this.menuItems = new Map(items.map(item => [item.id, item]))
    this.buildAffinityMatrix(items)
  }

  private buildAffinityMatrix(items: MenuItem[]) {
    items.forEach(item1 => {
      const affinities: ItemAffinity[] = []
      
      items.forEach(item2 => {
        if (item1.id !== item2.id) {
          const score = this.calculateAffinityScore(item1, item2)
          affinities.push({ itemId: item2.id, score })
        }
      })
      
      // Sort affinities by score in descending order
      affinities.sort((a, b) => b.score - a.score)
      this.itemAffinityMatrix.set(item1.id, affinities)
    })
  }

  private calculateAffinityScore(item1: MenuItem, item2: MenuItem): number {
    let score = 0

    // Category complementarity
    if (this.areComplementaryCategories(item1.category, item2.category)) {
      score += 0.3
    }

    // Price range compatibility
    const priceDiff = Math.abs(item1.price - item2.price)
    score += Math.max(0, 0.2 - (priceDiff / Math.max(item1.price, item2.price)))

    // Ingredient diversity (if available)
    if (item1.ingredients && item2.ingredients) {
      const uniqueIngredients = new Set([
        ...item1.ingredients,
        ...item2.ingredients
      ])
      score += uniqueIngredients.size / (item1.ingredients.length + item2.ingredients.length)
    }

    // Popular combination bonus
    if (item1.soldCount > 0 && item2.soldCount > 0) {
      score += 0.1 * Math.min(item1.soldCount, item2.soldCount) / Math.max(item1.soldCount, item2.soldCount)
    }

    return score
  }

  private areComplementaryCategories(cat1: string, cat2: string): boolean {
    const complementaryPairs = new Set([
      'main-dessert',
      'main-beverage',
      'appetizer-main',
      'salad-main',
      'main-side'
    ])
    
    return complementaryPairs.has(`${cat1}-${cat2}`) || complementaryPairs.has(`${cat2}-${cat1}`)
  }

  public getRecommendations(
    cartItems: CartItem[],
    maxRecommendations: number = 3
  ): RecommendationResult[] {
    if (cartItems.length === 0) return []

    // Calculate aggregate affinity scores for all potential recommendations
    const scoreMap = new Map<string, number>()
    const reasonMap = new Map<string, string>()

    cartItems.forEach(cartItem => {
      const affinities = this.itemAffinityMatrix.get(cartItem.id) || []
      
      affinities.forEach(({ itemId, score }) => {
        // Skip if item is already in cart
        if (cartItems.some(item => item.id === itemId)) return

        const currentScore = scoreMap.get(itemId) || 0
        const weightedScore = score * cartItem.quantity
        scoreMap.set(itemId, currentScore + weightedScore)

        // Track reason for recommendation
        const recommendedItem = this.menuItems.get(itemId)
        const currentItem = this.menuItems.get(cartItem.id)
        if (recommendedItem && currentItem) {
          reasonMap.set(
            itemId,
            this.generateRecommendationReason(currentItem, recommendedItem)
          )
        }
      })
    })

    // Sort and return top recommendations
    const recommendations = Array.from(scoreMap.entries())
      .sort(([, scoreA], [, scoreB]) => scoreB - scoreA)
      .slice(0, maxRecommendations)
      .map(([itemId, score]) => ({
        itemId,
        score,
        reason: reasonMap.get(itemId) || "Frequently bought together"
      }))

    return recommendations
  }

  private generateRecommendationReason(
    currentItem: MenuItem,
    recommendedItem: MenuItem
  ): string {
    if (this.areComplementaryCategories(currentItem.category, recommendedItem.category)) {
      return `Perfect complement to your ${currentItem.name}`
    }
    if (recommendedItem.soldCount > 100) {
      return "Customer favorite"
    }
    return "Frequently bought together"
  }
} 