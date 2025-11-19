import { GoogleGenerativeAI } from '@google/generative-ai';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyAUKemEjooWExY-em3ygdg8JWq-BN82XQ4';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

interface WatermarkLocation {
  hasWatermark: boolean;
  location?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center' | 'top' | 'bottom' | 'left' | 'right';
  confidence: number;
  description?: string;
}

export class ImageProcessor {
  private visionModel: any;

  constructor() {
    this.visionModel = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
  }

  /**
   * Download image from URL
   */
  private async downloadImage(url: string): Promise<Buffer> {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to download image: ${response.status}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }

  /**
   * Detect watermark location using Gemini Vision API
   */
  async detectWatermark(imageBuffer: Buffer): Promise<WatermarkLocation> {
    const base64Image = imageBuffer.toString('base64');

    const prompt = `
Analyze this image for text overlays, logos, or watermarks.

Return a JSON object with this structure:
{
  "hasWatermark": true/false,
  "location": "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center" | "top" | "bottom" | "left" | "right",
  "confidence": 0.0 to 1.0,
  "description": "Brief description of what was detected"
}

IMPORTANT:
- Return ONLY the JSON object, no explanations
- Set hasWatermark to true if you detect ANY text, logo, or overlay
- Location should be the primary position of the watermark
- Confidence: 1.0 = definitely has watermark, 0.0 = no watermark
`;

    const result = await this.visionModel.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image,
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { hasWatermark: false, confidence: 0 };
    }

    const data = JSON.parse(jsonMatch[0]);
    return data;
  }

  /**
   * Remove watermark by cropping or inpainting based on location
   */
  async removeWatermark(imageBuffer: Buffer, location: WatermarkLocation): Promise<Buffer> {
    if (!location.hasWatermark || location.confidence < 0.5) {
      return imageBuffer; // No watermark or low confidence, return original
    }

    const image = sharp(imageBuffer);
    const metadata = await image.metadata();
    const width = metadata.width!;
    const height = metadata.height!;

    // Calculate crop area based on watermark location
    let cropArea = { left: 0, top: 0, width, height };

    switch (location.location) {
      case 'top-left':
        cropArea = { left: Math.floor(width * 0.15), top: Math.floor(height * 0.15), width: Math.floor(width * 0.85), height: Math.floor(height * 0.85) };
        break;
      case 'top-right':
        cropArea = { left: 0, top: Math.floor(height * 0.15), width: Math.floor(width * 0.85), height: Math.floor(height * 0.85) };
        break;
      case 'bottom-left':
        cropArea = { left: Math.floor(width * 0.15), top: 0, width: Math.floor(width * 0.85), height: Math.floor(height * 0.85) };
        break;
      case 'bottom-right':
        cropArea = { left: 0, top: 0, width: Math.floor(width * 0.85), height: Math.floor(height * 0.85) };
        break;
      case 'top':
        cropArea = { left: 0, top: Math.floor(height * 0.1), width, height: Math.floor(height * 0.9) };
        break;
      case 'bottom':
        cropArea = { left: 0, top: 0, width, height: Math.floor(height * 0.9) };
        break;
      case 'left':
        cropArea = { left: Math.floor(width * 0.1), top: 0, width: Math.floor(width * 0.9), height };
        break;
      case 'right':
        cropArea = { left: 0, top: 0, width: Math.floor(width * 0.9), height };
        break;
      case 'center':
        // For center watermarks, we can't simply crop, return original
        console.log('Center watermark detected, manual removal required');
        return imageBuffer;
    }

    // Crop and resize back to original dimensions
    const processed = await image
      .extract(cropArea)
      .resize(width, height, { fit: 'fill' })
      .jpeg({ quality: 90 })
      .toBuffer();

    return processed;
  }

  /**
   * Process a single image: download, detect watermark, remove if found
   */
  async processImage(imageUrl: string): Promise<Buffer> {
    console.log(`Processing image: ${imageUrl}`);

    // Download image
    const imageBuffer = await this.downloadImage(imageUrl);

    // Detect watermark
    const watermarkInfo = await this.detectWatermark(imageBuffer);
    console.log(`Watermark detection:`, watermarkInfo);

    // Remove watermark if detected
    if (watermarkInfo.hasWatermark && watermarkInfo.confidence >= 0.5) {
      const processed = await this.removeWatermark(imageBuffer, watermarkInfo);
      console.log(`Watermark removed from ${imageUrl}`);
      return processed;
    }

    return imageBuffer;
  }

  /**
   * Process multiple images in batch
   */
  async processBatch(imageUrls: string[]): Promise<{ url: string; buffer: Buffer }[]> {
    const results = [];

    for (const url of imageUrls) {
      try {
        const buffer = await this.processImage(url);
        results.push({ url, buffer });
      } catch (error) {
        console.error(`Failed to process image ${url}:`, error);
      }
    }

    return results;
  }

  /**
   * Save processed image to disk
   */
  async saveImage(buffer: Buffer, filename: string, outputDir: string = '/tmp/processed-images'): Promise<string> {
    // Ensure output directory exists
    await fs.mkdir(outputDir, { recursive: true });

    const outputPath = path.join(outputDir, filename);
    await fs.writeFile(outputPath, buffer);

    return outputPath;
  }
}
