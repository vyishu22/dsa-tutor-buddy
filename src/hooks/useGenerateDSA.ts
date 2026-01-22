import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { DSAContent, GenerationState } from "@/lib/types";
import { toast } from "sonner";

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
      const errorMessage = err instanceof Error ? err.message : "Failed to generate content";
      setState({ isLoading: false, error: errorMessage, content: null });
      toast.error(errorMessage);
    }
  };

  const reset = () => {
    setState({ isLoading: false, error: null, content: null });
  };

  return { ...state, generate, reset };
}
