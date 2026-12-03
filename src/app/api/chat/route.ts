import { NextRequest, NextResponse } from "next/server";
import { findRelevantDocs, type ScoredDoc } from "@/lib/simpleRag";

export const runtime = "nodejs";
export const maxDuration = 30;

function getPortfolioFallback(
  question: string,
  docs: ScoredDoc[]
): string {
  const keywords = Array.from(
    new Set(
      question
        .toLowerCase()
        .match(/[a-z0-9]+/g)
        ?.filter((word) => word.length > 3) ?? []
    )
  );
  const candidates = docs
    .filter((doc) => doc.score > 0)
    .flatMap((doc) =>
      (doc.content.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [doc.content]).map(
        (sentence) => ({
          sentence: sentence.trim(),
          score: keywords.filter((word) =>
            sentence.toLowerCase().includes(word)
          ).length,
        })
      )
    )
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score);

  return (
    candidates[0]?.sentence ??
    "I don't have that detail in my portfolio. Try asking about my experience, projects, skills, or education."
  );
}

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    const message =
      typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof body.message === "string"
        ? body.message
        : "";

    if (!message.trim()) {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }

    const topDocs = await findRelevantDocs(message, 3);
    const contextText = topDocs
      .map((doc) => `[${doc.title}]: ${doc.content}`)
      .join("\n\n");

    const ollamaUrl =
      process.env.OLLAMA_BASE_URL || "http://localhost:11434";
    const model = process.env.OLLAMA_MODEL || "llama3.2";

    const prompt = `Answer the question using ONLY the portfolio data below. Keep it clear, friendly, and accurate. Do not make up facts.

Portfolio Data:
${contextText}

Question: ${message}`;

    try {
      const response = await fetch(`${ollamaUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        throw new Error(`Ollama request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (typeof data.response === "string" && data.response.trim()) {
        return NextResponse.json({ answer: data.response.trim() });
      }
    } catch (error) {
      console.warn("Ollama chat unavailable; using portfolio fallback.", error);
    }

    return NextResponse.json({
      answer: getPortfolioFallback(message, topDocs),
    });
  } catch (error) {
    console.error("Unable to process portfolio chat request.", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
