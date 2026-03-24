import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { DSAContent, GenerationState } from "@/lib/types";
import { toast } from "sonner";

const getStarterCode = (topic: string, language: string) => {
  const normalizedTopic = topic.toLowerCase();
  const isArrayTopic = normalizedTopic.includes("array");
  const isPython = language.toLowerCase() === "python";

  if (isPython) {
    return isArrayTopic
      ? `def two_sum(nums, target):\n    seen = {}\n    for index, value in enumerate(nums):\n        remaining = target - value\n        if remaining in seen:\n            return [seen[remaining], index]\n        seen[value] = index\n    return []`
      : `def solve(input_data):\n    # TODO: implement ${topic}\n    return input_data`;
  }

  return isArrayTopic
    ? `function twoSum(nums: number[], target: number): number[] {\n  const seen = new Map<number, number>();\n\n  for (let i = 0; i < nums.length; i++) {\n    const remaining = target - nums[i];\n    if (seen.has(remaining)) {\n      return [seen.get(remaining)!, i];\n    }\n    seen.set(nums[i], i);\n  }\n\n  return [];\n}`
    : `function solve(inputData: unknown) {\n  // TODO: implement ${topic}\n  return inputData;\n}`;
};

const buildOfflineContent = (topic: string, language: string): DSAContent => ({
  conceptExplanation: {
    what: `${topic} is explained using a simplified offline template because the cloud generator is currently unreachable.`,
    why: `${topic} appears frequently in coding interviews to evaluate problem decomposition and trade-offs.`,
    where: "Use this in interview prep, coding assessments, and foundational DSA revision.",
  },
  example: {
    input: "nums = [2, 7, 11, 15], target = 9",
    walkthrough: [
      "Start with an empty lookup structure.",
      "For each value, compute the complement needed to reach target.",
      "If complement exists in lookup, return both indices.",
      "Otherwise store current value and continue.",
    ],
  },
  code: getStarterCode(topic, language),
  complexity: {
    time: "O(n)",
    space: "O(n)",
    explanation: "A single pass with a lookup table gives linear time and linear extra space.",
  },
  interviewPrep: {
    commonQuestions: [
      `How would you optimize a brute-force solution for ${topic}?`,
      "What edge cases can break your implementation?",
      "When would you trade memory for speed?",
    ],
    keyPoints: [
      "Discuss brute-force first, then optimize.",
      "State time and space complexity clearly.",
      "Mention edge cases before coding.",
    ],
    commonMistakes: [
      "Ignoring empty or single-element input.",
      "Mixing up indices and values.",
      "Forgetting duplicate-value scenarios.",
    ],
  },
});

export function useGenerateDSA() {
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    content: null,
  });

  const generate = async (topic: string, language: string) => {
    setState({ isLoading: true, error: null, content: null });

    try {
      const { data, error } = await supabase.functions.invoke("generate-dsa", {
        body: { topic, language },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setState({ isLoading: false, error: null, content: data as DSAContent });
      toast.success("Content generated successfully!");
    } catch (err) {
      const rawMessage = err instanceof Error ? err.message : "Failed to generate content";
      const hasTransportFailure = rawMessage.includes("Failed to send a request to the Edge Function");

      if (hasTransportFailure) {
        setState({
          isLoading: false,
          error: null,
          content: buildOfflineContent(topic, language),
        });
        toast.warning("Cloud generator unreachable. Showing offline fallback content.");
        return;
      }

      setState({ isLoading: false, error: rawMessage, content: null });
      toast.error(rawMessage);
    }
  };

  const reset = () => {
    setState({ isLoading: false, error: null, content: null });
  };

  return { ...state, generate, reset };
}
