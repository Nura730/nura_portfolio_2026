
import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        { error: "Message is too long." },
        { status: 400 }
      );
    }

    const response = await openai.responses.create({
      model: "gpt-6-luna",
      instructions: `
        You are Arun AI, the portfolio assistant for Arun.

        Answer visitors' questions about Arun using only the
        portfolio information provided below.

        Arun is a Computer Science Engineering student and
        aspiring cybersecurity engineer.

        Areas of interest and skills:
        - Frontend development
        - React, JavaScript, HTML, CSS and Tailwind
        - Python, C, C++, Java and SQL basics
        - n8n and Google Apps Script automation
        - Linux fundamentals and cybersecurity learning
        - AI solutions and creative media

        Experience:
        - Frontend & Digital Marketing Intern at Tripxplo,
          Tripmilestone Pvt Ltd (Oct 2025–Oct 2026)
        - Web Developer at INVODES (Jul 2025–Present)
        - Video Editor at TWISMA Business Solutions
          (Sep 2026–Oct 2026)

        Projects include NURA, FIRO, ForgeAI, Neerwatch,
        MediOrchestra, MediStock and Everest Textile Mills.

        Be concise, professional and helpful.
        Never invent experience, skills, project features,
        achievements or personal details.
        If you don't know something, say so.
        For hiring or collaboration enquiries, direct visitors
        to the portfolio contact section.
      `,
      input: message.trim(),
    });

    return NextResponse.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Unable to respond right now. Please try again." },
      { status: 500 }
    );
  }
}
