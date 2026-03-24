import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const getFallbackCode = (topic: string, language: string) => {
  const isPython = language.toLowerCase() === "python";

  if (isPython) {
    return `def solve(input_data):\n    # Offline fallback for ${topic}\n    return input_data`;
  }

  return `function solve(inputData) {\n  // Offline fallback for ${topic}\n  return inputData;\n}`;
};

const buildFallbackPayload = (topic: string, language: string) => ({
  conceptExplanation: {
    what: `${topic} fallback content generated because LOVABLE_API_KEY is not configured on the Edge Function.`,
    why: `${topic} is commonly used to evaluate reasoning and complexity trade-offs in interviews.`,
    where: "Use this as a temporary study guide until cloud AI generation is configured.",
  },
  example: {
    input: "Sample input relevant to the topic",
    walkthrough: [
      "Identify the core pattern behind the problem.",
      "Choose a data structure to optimize operations.",
      "Implement and verify with edge cases.",
    ],
  },
  code: getFallbackCode(topic, language),
  complexity: {
    time: "O(n)",
    space: "O(n)",
    explanation: "Typical optimized interview approach with linear scan and auxiliary memory.",
  },
  interviewPrep: {
    commonQuestions: [
      `How do you optimize the brute-force approach for ${topic}?`,
      "What edge cases should you test first?",
      "How would constraints change your approach?",
    ],
    keyPoints: [
      "Explain your intuition before coding.",
      "State complexity clearly.",
      "Call out edge cases early.",
    ],
    commonMistakes: [
      "Skipping boundary checks.",
      "Using incorrect data structure operations.",
      "Not validating with small examples.",
    ],
  },
});

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, language } = await req.json();
    
    if (!topic || !language) {
      return new Response(
        JSON.stringify({ error: "Topic and language are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    const OPENROUTER_API_KEY = Deno.env.get("OPENROUTER_API_KEY");
    const API_KEY = (OPENROUTER_API_KEY ?? LOVABLE_API_KEY ?? "").trim();
    const OPENROUTER_MODEL = Deno.env.get("OPENROUTER_MODEL") || "openai/gpt-4o-mini";
    if (!API_KEY) {
      return new Response(
        JSON.stringify(buildFallbackPayload(topic, language)),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const systemPrompt = `You are an expert DSA instructor helping college students prepare for technical interviews. Your explanations are clear, beginner-friendly, and interview-oriented.

Always respond in the following JSON format (no markdown code blocks, just pure JSON):
{
  "conceptExplanation": {
    "what": "Clear explanation of what the topic is",
    "why": "Why this data structure/algorithm is important and used",
    "where": "Real-world applications and use cases"
  },
  "example": {
    "input": "A simple example input",
    "walkthrough": ["Step 1: ...", "Step 2: ...", "Step 3: ..."]
  },
  "code": "Clean, well-commented, interview-ready code here",
  "complexity": {
    "time": "O(...)",
    "space": "O(...)",
    "explanation": "Simple explanation of why these complexities apply"
  },
  "interviewPrep": {
    "commonQuestions": ["Question 1", "Question 2", "Question 3"],
    "keyPoints": ["Key point 1", "Key point 2", "Key point 3"],
    "commonMistakes": ["Mistake 1", "Mistake 2", "Mistake 3"]
  }
}`;

    const userPrompt = `Explain the DSA topic "${topic}" in a simple and interview-oriented way. Provide clean, correct, and executable ${language} code. Make sure the code is well-commented and follows best practices.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://zjojyvmirjoqvfrekzod.supabase.co",
        "X-Title": "DSA Tutor Buddy",
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 4000,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Usage limit reached. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({
          error: "Failed to generate content. Please try again.",
          upstreamStatus: response.status,
          upstreamBody: errorText,
        }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("No content in response");
    }

    // Parse the JSON response
    let parsedContent;
    try {
      // Remove potential markdown code blocks
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedContent = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("Parse error:", parseError);
      // Return raw content if parsing fails
      parsedContent = { raw: content };
    }

    return new Response(
      JSON.stringify(parsedContent),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
