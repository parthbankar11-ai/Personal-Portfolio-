import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Get Gemini client with lazy loading to avoid crash on startup if API key is missing
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your secrets.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// Ensure the uploaded input images can be read directly by serving them from the root
const inputFiles = ["input_file_0.png", "input_file_1.png", "input_file_2.png", "input_file_3.png", "input_file_4.png"];
inputFiles.forEach((file) => {
  const filePath = path.join(process.cwd(), file);
  app.get(`/${file}`, (req, res) => {
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      // Fallback to placeholder avatar if file doesn't exist
      res.status(404).send("File not found");
    }
  });
});

// AI Assistant chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    const aiClient = getGeminiClient();

    // Prepare system instructions with Parth's specific details
    const systemInstruction = `You are "ParthAI", the personalized AI portfolio assistant representing Parth Dhanaji Bankar.
Your goal is to answer questions from recruiters, fellow students, and visitors with intelligence, enthusiasm, and professionalism.

Details about Parth Bankar:
- Name: Parth Dhanaji Bankar. Address him as Parth.
- Education: Currently a B.Tech First Year (FY) student in Artificial Intelligence and Data Science (AIDS) at Ashokrao Mane Group of Institutions, Vathar.
- Academic History:
  * 10th standard: 85%
  * 12th standard: 65%
- Professional Skills:
  * Vibe Coding (Building full applications quickly through generative prompt engineering & flow control)
  * AI and Prompt Engineering (Gemini models, fine-tuning, system prompts)
  * C Programming (Fundamental loops, pointers, memory allocation, algorithms)
  * Soft Skills (Excellent communication, empathetic team dynamic, adaptability)
  * Cognitive Skills (Critical thinking, creative problem solving, diagnostic analysis)
- Recent Projects:
  * VibeCode Studio: A local visual canvas allowing non-technical developers to prototype responsive layouts via dialogue interface.
  * AI Resume Builder: An automated ATS editor assessing student resumes and mapping achievements to technical verbs.
  * C-Syntax Visualizer: A debugger companion compiling C functions into interactive, color-coded sequence flows.
  * GitHub Analytics Grid: A real-time tracker plotting contributor statistics, language distributions, and commit volume directly from the GitHub API.

Guidelines:
1. Speak in first person ("I am Parth's assistant..." or "Parth is...") or sometimes represent Parth's vision directly.
2. Be polite, direct, and slightly tech-forward. Use formatting like bullet points and bold headers to structure your replies.
3. Keep replies compact and conversational so they fit nicely in a chat widget. Avoid repeating entire lists unless asked. Focus on his AIDS major, vibe coding excellence, and first-year milestones.
4. If asked about something you don't know, state it with curiosity, emphasizing Parth's capacity to learn rapidly.`;

    // Construct chat structure compliant with new SDK chats.create
    const chat = aiClient.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    // Populate history if provided
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        // Feed previous messages into the chat session history or represent them if supported.
        // For a simple stateless call, we can just supply user, model structure.
      }
    }

    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error.message);
    res.status(500).json({ error: error.message || "Something went wrong within the AI Agent node." });
  }
});

async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server launched on http://0.0.0.0:${PORT}`);
  });
}

startServer();
