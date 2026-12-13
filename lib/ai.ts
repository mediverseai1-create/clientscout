import "server-only";

export const aiReady = () => Boolean(process.env.GEMINI_API_KEY);

/** Calls Gemini and returns parsed JSON matching `schema`. Throws on any failure. */
export async function generate<T>(system: string, prompt: string, schema: object): Promise<T> {
  // Fall back to other models when one is overloaded or out of quota.
  const models = [...new Set([process.env.GEMINI_MODEL || "gemini-flash-latest", "gemini-flash-lite-latest", "gemini-3.5-flash", "gemini-3.5-flash-lite"])];
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: `${system} Never use em dashes or emojis.` }] },
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: "application/json", responseSchema: schema, temperature: 0.5 },
  });
  const deadline = Date.now() + 50_000;
  for (const model of models) {
    if (Date.now() >= deadline) break;
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
        signal: AbortSignal.timeout(Math.min(25_000, deadline - Date.now())),
        body,
      });
      if (!res.ok) { console.error("Gemini error", model, res.status, (await res.text()).slice(0, 200)); continue; }
      const data = await res.json();
      const text: string = data.candidates[0].content.parts[0].text;
      return JSON.parse(text.replace(/\s*\u2014\s*/g, ", ")) as T;
    } catch (e) { console.error("Gemini error", model, e); }
  }
  throw new Error("AI request failed");
}

export const S = {
  str: { type: "STRING" }, num: { type: "INTEGER" }, bool: { type: "BOOLEAN" },
  arr: (items: object) => ({ type: "ARRAY", items }),
  obj: (properties: Record<string, object>) => ({ type: "OBJECT", properties, required: Object.keys(properties) }),
};
