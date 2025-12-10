import type { VercelRequest, VercelResponse } from "@vercel/node";
import { storage } from "../server/storage";
import { insertContactSchema } from "../shared/schema";
import { z } from "zod";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ 
      success: false, 
      message: "Method not allowed" 
    });
    return;
  }

  try {
    const validatedData = insertContactSchema.parse(req.body);
    const message = await storage.createContactMessage(validatedData);
    
    console.log("New contact message received:", {
      name: message.name,
      email: message.email,
      subject: message.subject,
    });
    
    res.status(201).json({ 
      success: true, 
      message: "Message received successfully",
      id: message.id 
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ 
        success: false, 
        message: "Validation failed", 
        errors: error.errors 
      });
    } else {
      console.error("Error saving contact message:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to send message" 
      });
    }
  }
}

