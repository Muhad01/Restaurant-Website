interface SalesData {
  price: number
  soldCount: number
  revenue: number
}

interface OptimizationResult {
  optimalPrice: number
  expectedRevenue: number
  confidence: number
}

export function optimizePriceWithDP(
  historicalData: SalesData[],
  minPrice: number,
  maxPrice: number,
  priceStep: number = 0.5
): OptimizationResult {
  // Create price points array
  const pricePoints = []
  for (let price = minPrice; price <= maxPrice; price += priceStep) {
    pricePoints.push(parseFloat(price.toFixed(2)))
  }

  // Initialize DP table
  const dp: number[][] = Array(pricePoints.length)
    .fill(0)
    .map(() => Array(historicalData.length + 1).fill(0))

  // Initialize demand elasticity matrix
  const elasticity: number[] = Array(pricePoints.length).fill(0)

  // Calculate price elasticity for each price point
  pricePoints.forEach((price, i) => {
    const relevantData = historicalData.filter(
      (data) => Math.abs(data.price - price) <= priceStep
    )
    if (relevantData.length > 0) {
      const avgSales = relevantData.reduce((sum, data) => sum + data.soldCount, 0) / relevantData.length
      elasticity[i] = avgSales
    } else {
      // Estimate elasticity using nearby price points
      const nearestData = historicalData.reduce((nearest, data) => {
        return Math.abs(data.price - price) < Math.abs(nearest.price - price)
          ? data
          : nearest
      })
      elasticity[i] = nearestData.soldCount * (1 - Math.abs(price - nearestData.price) / nearestData.price)
    }
  })

  // Fill DP table
  for (let i = 0; i < pricePoints.length; i++) {
    for (let t = 1; t <= historicalData.length; t++) {
      // Calculate expected revenue for current price point
      const expectedRevenue = pricePoints[i] * elasticity[i]
      
      // Consider previous optimal solutions
      const previousMax = i > 0 ? dp[i - 1][t] : 0
      const currentRevenue = expectedRevenue + dp[i][t - 1]
      
      dp[i][t] = Math.max(previousMax, currentRevenue)
    }
  }

  // Find optimal price point
  let maxRevenue = 0
  let optimalPriceIndex = 0
  
  for (let i = 0; i < pricePoints.length; i++) {
    if (dp[i][historicalData.length] > maxRevenue) {
      maxRevenue = dp[i][historicalData.length]
      optimalPriceIndex = i
    }
  }

  // Calculate confidence based on data density
  const dataPoints = historicalData.length
  const priceRange = maxPrice - minPrice
  const confidence = Math.min(
    (dataPoints / (priceRange / priceStep)) * 100,
    100
  )

  return {
    optimalPrice: pricePoints[optimalPriceIndex],
    expectedRevenue: maxRevenue,
    confidence
  }
} 