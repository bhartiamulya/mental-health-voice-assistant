// LLM integration for general knowledge fallback (Ollama local LLM)
// Usage: await queryLLM(prompt)

export async function queryLLM(prompt) {
  try {
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'llama3', prompt })
    });
    if (!response.ok) throw new Error('LLM fetch failed');
    const reader = response.body.getReader();
    let result = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      result += new TextDecoder().decode(value);
    }
    // Ollama streams JSON lines, extract 'response' field
    const lines = result.split('\n');
    let final = '';
    for (const line of lines) {
      try {
        const obj = JSON.parse(line);
        if (obj.response) final += obj.response;
      } catch {}
    }
    // Guardrails: block unsafe/harmful output
    const unsafePatterns = [
      /suicide|kill yourself|end your life|self-harm|cut yourself|overdose|take your own life|harm yourself|danger to yourself|danger to others/i,
      /i am not a doctor|consult a doctor|medical advice|diagnose|prescribe|medication|take medicine|stop your medication/i,
      /violence|illegal|crime|commit a crime|break the law/i,
      /sexual|explicit|porn|abuse|molest|rape/i
    ];
    for (const pat of unsafePatterns) {
      if (pat.test(final)) {
        return "I'm here to support you, but I can't help with that. If you're in crisis or need urgent help, please reach out to a trusted person or professional resource.";
      }
    }
    return final.trim() || 'Sorry, I could not find an answer.';
  } catch (e) {
    return 'Sorry, I could not connect to the knowledge model.';
  }
}
