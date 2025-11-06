import { GoogleGenAI, Modality } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { dishName, ingredients, cookingInstructions } = await request.json();

    const ai = new GoogleGenAI({
      apiKey: "AIzaSyBPc8PfbEp0RppokSBeD7Fu9pLRAQENaT8"
    });

    // Create a detailed prompt for dish image generation
    const prompt = `Create a high-quality, appetizing food photography image of a dish called "${dishName}". 
    
    Ingredients: ${ingredients}
    
    Cooking Instructions: ${cookingInstructions}
    
    The image should be professionally shot, well-lit, restaurant-quality food photography with beautiful presentation, garnishing, and plating. Make it look delicious and appetizing.`;

    // Generate the image using Gemini
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image-generation",
      contents: prompt,
      config: {
        responseModalities: [Modality.TEXT, Modality.IMAGE],
      },
    });

    // Extract the image data
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const imageData = part.inlineData.data;
        return NextResponse.json({ 
          success: true, 
          imageData: `data:image/png;base64,${imageData}` 
        });
      }
    }

    return NextResponse.json({ 
      success: false, 
      error: "No image generated" 
    }, { status: 400 });

  } catch (error) {
    console.error("Error generating dish image:", error);
    return NextResponse.json({ 
      success: false, 
      error: "Failed to generate image" 
    }, { status: 500 });
  }
} 