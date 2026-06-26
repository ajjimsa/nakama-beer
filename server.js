import "dotenv/config";
import express from "express";
import { SYSTEM_INSTRUCTION, buildUserPrompt, validateAdviceRequest } from "./prompts.js";

const app = express();
const port = Number(process.env.PORT || 4173);
const nvidiaModel = process.env.NVIDIA_MODEL || "meta/llama-3.1-8b-instruct";
const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite";

app.use(express.json({ limit: "1mb" }));
app.use(express.static("."));

function parseGeminiText(data) {
  return data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim() || "";
}

function parseJsonResponse(text) {
  const cleaned = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  return JSON.parse(match ? match[0] : cleaned);
}

function normalizeReplies(parsed, friends) {
  const replies = friends.map((friend) => {
    const reply = parsed.replies?.find((item) => item.friendId === friend.id);
    const text = polishAdviceText(reply?.text) || `${friend.name} está mirando la birra como si ahí estuviera la respuesta.`;
    return {
      friendId: friend.id,
      text,
      demo: !reply?.text,
    };
  });

  const demoCount = replies.filter((reply) => reply.demo).length;
  const source = demoCount === 0 ? "ai" : "partial";

  return { replies, source };
}

function polishAdviceText(text) {
  if (typeof text !== "string") return "";
  let clean = text
    .replace(/[@#][\p{L}\p{N}_-]+/gu, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!clean) return "";

  const sentences = clean.match(/[^.!?¿]+[.!?]?/g)?.map((sentence) => sentence.trim()).filter(Boolean) || [clean];
  const nonQuestions = sentences.filter((sentence) => !/[¿?]/.test(sentence));
  clean = (nonQuestions.length ? nonQuestions : sentences).join(" ").trim();

  return clean
    .replace(/\s+([,.!?])/g, "$1")
    .replace(/[:;,]\s*$/g, ".")
    .replace(/\b(si te apuntaste|lee el guion)\.?$/i, "")
    .slice(0, 260)
    .trim();
}

async function callNvidia({ problem, mode, friends, history }) {
  const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
    },
    body: JSON.stringify({
      model: nvidiaModel,
      messages: [
        { role: "system", content: SYSTEM_INSTRUCTION },
        { role: "user", content: buildUserPrompt({ problem, mode, friends, history }) },
      ],
      temperature: 0.72,
      top_p: 0.9,
      max_tokens: 900,
      response_format: { type: "json_object" },
    }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data?.error?.message || "NVIDIA no ha podido responder.");

  const text = data?.choices?.[0]?.message?.content?.trim() || "";
  return { parsed: parseJsonResponse(text), model: nvidiaModel, provider: "nvidia" };
}

async function callGemini({ problem, mode, friends, history }) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: [
        {
          role: "user",
          parts: [{ text: buildUserPrompt({ problem, mode, friends, history }) }],
        },
      ],
      generationConfig: {
        temperature: 0.72,
        topP: 0.9,
        maxOutputTokens: 900,
        responseMimeType: "application/json",
      },
    }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data?.error?.message || "Gemini no ha podido responder.");

  return { parsed: parseJsonResponse(parseGeminiText(data)), model: geminiModel, provider: "gemini" };
}

app.post("/api/advice", async (req, res) => {
  const hasNvidia = Boolean(process.env.NVIDIA_API_KEY);
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  if (!hasNvidia && !hasGemini) {
    res.status(400).json({
      error: "Falta NVIDIA_API_KEY o GEMINI_API_KEY. Crea un .env a partir de .env.example y reinicia el servidor.",
    });
    return;
  }

  const { mode = "new" } = req.body || {};
  const validated = validateAdviceRequest(req.body || {});
  if (validated.error) {
    res.status(422).json({ error: validated.error });
    return;
  }

  const { problem, friends, history } = validated;

  try {
    const result = hasNvidia
      ? await callNvidia({ problem, mode, friends, history })
      : await callGemini({ problem, mode, friends, history });
    const { replies, source } = normalizeReplies(result.parsed, friends);

    res.json({ replies, model: result.model, provider: result.provider, source });
  } catch (error) {
    res.status(500).json({ error: error.message || "Error llamando al proveedor de IA." });
  }
});

app.listen(port, () => {
  console.log(`Nakama Beer en http://localhost:${port}`);
});
