import { NextResponse } from "next/server"

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

type ChatRequestBody = {
  messages: ChatMessage[]
}

export const runtime = "nodejs"

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY (set it in .env.local)" },
        { status: 500 },
      )
    }

    const body = (await req.json().catch(() => null)) as ChatRequestBody | null
    const messages = body?.messages

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Request body must include a non-empty messages array" },
        { status: 400 },
      )
    }

    const last = messages[messages.length - 1]
    if (!last || last.role !== "user" || !last.content?.trim()) {
      return NextResponse.json(
        { error: "Last message must be a non-empty user message" },
        { status: 400 },
      )
    }

    const model = process.env.GEMINI_MODEL || "gemini-1.5-flash"

    // Convert UI messages into Gemini 'contents' format.
    // NOTE: Gemini uses role: 'user' and role: 'model'.
    const contents = messages
      .filter((m) => m.content?.trim())
      .map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }))

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

    const resp = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ contents }),
    })

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "")
      return NextResponse.json(
        {
          error: "Gemini API error",
          details: errText || resp.statusText,
        },
        { status: 500 },
      )
    }

    const data = (await resp.json()) as any
    const reply =
      data?.candidates?.[0]?.content?.parts?.map((p: any) => p?.text).filter(Boolean).join("") ||
      ""

    return NextResponse.json({ reply })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { error: "Unexpected server error while generating a reply" },
      { status: 500 },
    )
  }
}
