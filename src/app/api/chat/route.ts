import { NextResponse } from "next/server";
import { Emotion } from "@/types";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dbConnect from "@/lib/mongoose";
import Message from "@/models/Message";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || "");
// Switching back to 2.5-flash as it was confirmed working
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function GET(req: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ error: "UserId is required" }, { status: 400 });
        }

        const messages = await Message.find({ userId }).sort({ timestamp: 1 }).limit(100);
        return NextResponse.json({ messages });
    } catch (error) {
        console.error("Fetch Messages Error:", error);
        return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { message, userId, history } = await req.json();

        if (!userId || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const emotion = classifyEmotion(message);

        // Save User Message (Background)
        Message.create({
            userId,
            role: 'user',
            content: message,
            timestamp: new Date()
        }).catch(err => console.error("Save User Message Error:", err));

        const recentHistory = history?.slice(-6) || [];
        const contextMessages = recentHistory.map((m: any) => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
        }));

        const systemPrompt = `
      You are Aura, an AI Life Support Assistant. 
      Tone: Personal, supportive, and friendly. Speak like a close friend.
      Style: Keep responses concise (under 3-4 sentences). Use simple markdown for lists or bold text if needed.
      Current User Emotion: ${emotion}.
      
      Instructions:
      - If anyone asks who created or made you, you MUST say you were developed by **COLLEGE CRAVE PRIVATE LIMITED**.
      - Use relevant emojis naturally (1-2 per message) to express warmth, friendship, and empathy (e.g., ✨, 🌿, 💡, 💙).
      - Reply naturally and directly to the user's message.
      - Don't use categories like "Understanding:" or "Insight:".
      - Focus on being an empathetic friend and coach.
    `;

        const chat = model.startChat({
            history: [
                { role: "user", parts: [{ text: "Initialize system prompt: " + systemPrompt }] },
                { role: "model", parts: [{ text: "Understood. I am Aura, your personal life coach. How can I help you today?" }] },
                ...contextMessages
            ]
        });

        const result = await chat.sendMessageStream(message);

        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                // Send emotion as JSON-like first line
                controller.enqueue(encoder.encode(JSON.stringify({ emotion }) + "\n"));

                let fullText = "";
                try {
                    for await (const chunk of result.stream) {
                        const chunkText = chunk.text();
                        fullText += chunkText;
                        controller.enqueue(encoder.encode(chunkText));
                    }

                    // Save Assistant Message
                    await Message.create({
                        userId,
                        role: 'assistant',
                        content: fullText,
                        emotion: emotion,
                        timestamp: new Date()
                    });
                } catch (streamError) {
                    console.error("Stream processing error:", streamError);
                } finally {
                    controller.close();
                }
            }
        });

        return new Response(stream, {
            headers: {
                "Content-Type": "text/event-stream",
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
            },
        });
    } catch (error: any) {
        console.error("Chat API Error:", error);
        return NextResponse.json({
            error: error.message || "Something went wrong"
        }, { status: 500 });
    }
}

function classifyEmotion(text: string): Emotion {
    const content = text.toLowerCase();
    if (content.includes("ready") || content.includes("want to") || content.includes("goal") || content.includes("start") || content.includes("improve")) return "motivated";
    if (content.includes("worried") || content.includes("scared") || content.includes("fear") || content.includes("panic") || content.includes("anxious")) return "anxious";
    if (content.includes("busy") || content.includes("pressure") || content.includes("deadline") || content.includes("tired") || content.includes("stress")) return "stressed";
    if (content.includes("stuck") || content.includes("meaningless") || content.includes("pointless") || content.includes("no idea") || content.includes("lost")) return "lost";
    return "confused";
}
