import "server-only";

export const aiReady = () => Boolean(process.env.GEMINI_API_KEY);

/** Calls Gemini and returns parsed JSON matching `schema`. Throws on any failure. */
export async function generate<T>(system: string, prompt: string, schema: object): Promise<T> {
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    signal: AbortSignal.timeout(45_000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", responseSchema: schema, temperature: 0.5 },
    }),
  });
  if (!res.ok) { console.error("Gemini error", res.status, (await res.text()).slice(0, 500)); throw new Error("AI request failed"); }
  const data = await res.json();
  return JSON.parse(data.candidates[0].content.parts[0].text) as T;
}

export const S = {
  str: { type: "STRING" }, num: { type: "INTEGER" }, bool: { type: "BOOLEAN" },
  arr: (items: object) => ({ type: "ARRAY", items }),
  obj: (properties: Record<string, object>) => ({ type: "OBJECT", properties, required: Object.keys(properties) }),
};
