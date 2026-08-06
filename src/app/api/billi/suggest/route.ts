import { NextResponse } from "next/server";

export const runtime = "nodejs";

const GEMINI_MODEL = process.env.BILLI_GEMINI_MODEL ?? "gemini-flash-latest";
const OPENAI_MODEL = process.env.BILLI_OPENAI_MODEL ?? "gpt-4o-mini";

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
  const cleaned = content.replace(/^```(?:json)?/i, "").replace(/```$/, "");
  try {
    const parsed = JSON.parse(cleaned) as { suggestions?: unknown };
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
  return cleaned
    .split("\n")
    .map((line) => line.replace(/^[-*\d.\s]+/, "").trim())
    .filter((line) => line.length > 12 && !/^[{}[\]"]/.test(line))
    .slice(0, 3);
}

function splitDataUrl(image: string): { mimeType: string; data: string } | null {
  const match = /^data:(image\/[a-z+]+);base64,(.+)$/i.exec(image);
  if (!match) return null;
  return { mimeType: match[1], data: match[2] };
}

type VisionResult = { content: string } | { error: string };

async function askGemini(
  apiKey: string,
  image: string,
  prompt: string,
): Promise<VisionResult | null> {
  const parts = splitDataUrl(image);
  if (!parts) return null;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              { inlineData: { mimeType: parts.mimeType, data: parts.data } },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 1024,
          thinkingConfig: { thinkingBudget: 128 },
        },
      }),
    },
  );

  if (!response.ok) {
    return { error: await response.text() };
  }
  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return { content: data.candidates?.[0]?.content?.parts?.[0]?.text ?? "" };
}

async function askOpenAI(
  apiKey: string,
  image: string,
  prompt: string,
): Promise<VisionResult> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      max_tokens: 300,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: image, detail: "low" } },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    return { error: await response.text() };
  }
  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return { content: data.choices?.[0]?.message?.content ?? "" };
}

const LOCAL_TIPS: { match: RegExp; tips: string[] }[] = [
  {
    match: /^\/catalog/,
    tips: [
      "Filter by condition or category to shrink this list fast.",
      "Compare price per hour of use before you shortlist.",
    ],
  },
  {
    match: /^\/product\//,
    tips: [
      "Check hours, year and location before adding to cart.",
      "Ask sales for an inspection report on used units.",
    ],
  },
  {
    match: /^\/cart/,
    tips: [
      "Review quantities, then head to checkout.",
      "Heavy items ship freight — confirm your delivery site access.",
    ],
  },
  {
    match: /^\/checkout/,
    tips: [
      "Double-check the delivery address before placing the order.",
      "Use a site contact number that is reachable on delivery day.",
    ],
  },
  {
    match: /^\/contact/,
    tips: ["Mention the machine model and your timeline for a faster quote."],
  },
];

function localSuggestions(page: string, keyConfigured: boolean): string[] {
  const entry = LOCAL_TIPS.find((tip) => tip.match.test(page));
  if (entry) return entry.tips;
  return [
    "Browse the catalog to see what is in stock right now.",
    keyConfigured
      ? "Share your screen and Billi will read what you are doing."
      : "Add a vision API key to let Billi read your screen.",
  ];
}

export async function POST(request: Request) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  let body: SuggestBody;
  try {
    body = (await request.json()) as SuggestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { image, pagePath } = body;
  const page = typeof pagePath === "string" ? pagePath : "unknown";

  const keyConfigured = Boolean(geminiKey || openaiKey);
  const hasImage = typeof image === "string" && image.startsWith("data:image/");
  if (!keyConfigured || !hasImage) {
    return NextResponse.json({
      suggestions: localSuggestions(page, keyConfigured),
      mode: "local",
      keyConfigured,
    });
  }

  const prompt = `The user is on the route "${page}". What should they do next?`;

  const result = geminiKey
    ? await askGemini(geminiKey, image as string, prompt)
    : await askOpenAI(openaiKey as string, image as string, prompt);

  if (!result) {
    return NextResponse.json({ error: "Unsupported image format." }, { status: 400 });
  }
  if ("error" in result) {
    return NextResponse.json({
      suggestions: localSuggestions(page, keyConfigured),
      mode: "local",
      keyConfigured,
      notice: "Vision provider unavailable (rate limit or error) — showing local tips.",
    });
  }

  const suggestions = parseSuggestions(result.content);
  if (suggestions.length === 0) {
    return NextResponse.json({
      suggestions: localSuggestions(page, keyConfigured),
      mode: "local",
      keyConfigured,
    });
  }

  return NextResponse.json({ suggestions, mode: "vision", keyConfigured });
}
