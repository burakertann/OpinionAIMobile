const OPENAI_API_KEY = "YOUR_API_KEY_HERE";

export async function complete({ prompt, signal }: { prompt: string; signal?: AbortSignal }) {
  // OpenAI Chat Completions (non-stream)
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-5-nano-2025-08-07',  // hızlı/ekonomik bir model; dilediğini koy
      messages: [
        { role: 'system', content: 'Kısa ve net yanıt ver.' },
        { role: 'user', content: prompt },
      ],
    }),
    signal,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${err}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? '';
}
