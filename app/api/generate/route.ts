import { fal } from "@fal-ai/client";
import { NextRequest, NextResponse } from "next/server";

// Configure fal with API key from environment
fal.config({
  credentials: process.env.FAL_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const prompt = formData.get("prompt") as string;
    const imageFile = formData.get("image") as File;

    if (!prompt || !imageFile) {
      return NextResponse.json(
        { error: "Prompt and image are required" },
        { status: 400 }
      );
    }

    // Upload the reference image to fal storage
    const imageUrl = await fal.storage.upload(imageFile);

    // Call the Ideogram Character API
    const result = await fal.subscribe("fal-ai/ideogram/character", {
      input: {
        prompt,
        reference_image_urls: [imageUrl],
      },
      logs: true,
      onQueueUpdate: (update) => {
        if (update.status === "IN_PROGRESS") {
          console.log("Generation in progress...");
        }
      },
    });

    return NextResponse.json({
      images: result.data.images,
      seed: result.data.seed,
    });
  } catch (error) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { error: "Failed to generate image" },
      { status: 500 }
    );
  }
}

