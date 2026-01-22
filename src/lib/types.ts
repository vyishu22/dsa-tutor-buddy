export interface DSAContent {
  conceptExplanation: {
    what: string;
    why: string;
    where: string;
  };
  example: {
    input: string;
    walkthrough: string[];
  };
  code: string;
  complexity: {
    time: string;
    space: string;
    explanation: string;
  };
  interviewPrep: {
    commonQuestions: string[];
    keyPoints: string[];
    commonMistakes: string[];
  };
  raw?: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  content: DSAContent | null;
}
