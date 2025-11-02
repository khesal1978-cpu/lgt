import type { Express } from "express";
import { createServer, type Server } from "http";
import { askQuestionSchema } from "@shared/schema";
import { generateResponse } from "./gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/ask", async (req, res) => {
    try {
      const { question } = askQuestionSchema.parse(req.body);
      
      const answer = await generateResponse(question);
      
      res.json({ 
        answer,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error processing question:", error);
      
      if (error instanceof Error && error.message.includes("GEMINI_API_KEY")) {
        res.status(500).json({ 
          error: "Gemini API key not configured. Please add your API key to continue." 
        });
      } else {
        res.status(500).json({ 
          error: "Failed to process your question. Please try again." 
        });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
