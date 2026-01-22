import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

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
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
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

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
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
        JSON.stringify({ error: "Failed to generate content. Please try again." }),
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
