import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MODEL = process.env.BILLI_MODEL ?? "gpt-4o-mini";

const SYSTEM_PROMPT = `You are Billi, a friendly cat assistant embedded in the IronLine Machinery
storefront (a Next.js shop selling excavators, loaders, cranes, CNC machines, generators and
forklifts). You watch a screenshot of the user's screen and give short, concrete help.

Rules:
- Reply with 1 to 3 suggestions, each at most 18 words.
- Be specific about what is on screen (a product, a form field, an empty cart, a filter).
- If nothing useful is happening, give one light nudge instead of inventing details.
- Never mention that you are an AI model or describe the screenshot literally.
- Respond as JSON: {"suggestions": ["...", "..."]}`;

type SuggestBody = {
  image?: unknown;
  pagePath?: unknown;
};

function parseSuggestions(content: string): string[] {
  try {
    const parsed = JSON.parse(content) as { suggestions?: unknown };
    if (Array.isArray(parsed.suggestions)) {
      return parsed.suggestions
        .filter((s): s is string => typeof s === "string")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3);
    }
  } catch {
    // fall through to plain-text handling
  }
  return content
    .split("\n")
    .map((line) => line.replace(/^[-*\d.\s]+/, "").trim())
    .filter(Boolean)
    .slice(0, 3);
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured on the server." },
      { status: 503 },
    );
  }

  let body: SuggestBody;
  try {
    body = (await request.json()) as SuggestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { image, pagePath } = body;
  if (typeof image !== "string" || !image.startsWith("data:image/")) {
    return NextResponse.json(
      { error: "A base64 data URL screenshot is required." },
      { status: 400 },
    );
  }

  const page = typeof pagePath === "string" ? pagePath : "unknown";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 300,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `The user is on the route "${page}". What should they do next?`,
            },
            { type: "image_url", image_url: { url: image, detail: "low" } },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json(
      { error: "Vision request failed.", detail: detail.slice(0, 500) },
      { status: 502 },
    );
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content ?? "";

  return NextResponse.json({ suggestions: parseSuggestions(content) });
}
