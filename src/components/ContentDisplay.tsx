import { motion } from "framer-motion";
import { 
  BookOpen, 
  ListChecks, 
  Code2, 
  Timer, 
  GraduationCap,
  Lightbulb,
  AlertTriangle,
  HelpCircle
} from "lucide-react";
import { ContentSection } from "./ContentSection";
import { CodeBlock } from "./CodeBlock";
import type { DSAContent } from "@/lib/types";

interface ContentDisplayProps {
  content: DSAContent;
  language: string;
}

export function ContentDisplay({ content, language }: ContentDisplayProps) {
  // Handle raw content fallback
  if (content.raw) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="section-card mt-8"
      >
        <pre className="whitespace-pre-wrap text-foreground/90 font-mono text-sm">
          {content.raw}
        </pre>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 mt-8"
    >
      {/* Concept Explanation */}
      <ContentSection 
        title="Concept Explanation" 
        icon={<BookOpen className="w-5 h-5" />}
        delay={0}
      >
        <div className="space-y-4">
          <div>
            <h4 className="text-primary font-medium mb-1 flex items-center gap-2">
              <HelpCircle className="w-4 h-4" /> What is it?
            </h4>
            <p className="text-muted-foreground">{content.conceptExplanation?.what}</p>
          </div>
          <div>
            <h4 className="text-primary font-medium mb-1 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Why use it?
            </h4>
            <p className="text-muted-foreground">{content.conceptExplanation?.why}</p>
          </div>
          <div>
            <h4 className="text-primary font-medium mb-1 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Where is it applied?
            </h4>
            <p className="text-muted-foreground">{content.conceptExplanation?.where}</p>
          </div>
        </div>
      </ContentSection>

      {/* Example & Walkthrough */}
      <ContentSection 
        title="Example & Step-by-Step Walkthrough" 
        icon={<ListChecks className="w-5 h-5" />}
        delay={0.1}
      >
        <div className="space-y-4">
          <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm">
            <span className="text-muted-foreground">Input: </span>
            <span className="text-primary">{content.example?.input}</span>
          </div>
          <div className="space-y-2">
            {content.example?.walkthrough?.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <span className="text-muted-foreground">{step}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </ContentSection>

      {/* Code */}
      <ContentSection 
        title="Code Implementation" 
        icon={<Code2 className="w-5 h-5" />}
        delay={0.2}
      >
        <CodeBlock code={content.code || ""} language={language} />
      </ContentSection>

      {/* Complexity Analysis */}
      <ContentSection 
        title="Complexity Analysis" 
        icon={<Timer className="w-5 h-5" />}
        delay={0.3}
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-secondary/50 rounded-lg p-4 text-center">
            <div className="text-sm text-muted-foreground mb-1">Time Complexity</div>
            <div className="text-2xl font-mono font-bold text-primary">
              {content.complexity?.time}
            </div>
          </div>
          <div className="bg-secondary/50 rounded-lg p-4 text-center">
            <div className="text-sm text-muted-foreground mb-1">Space Complexity</div>
            <div className="text-2xl font-mono font-bold text-primary">
              {content.complexity?.space}
            </div>
          </div>
        </div>
        <p className="text-muted-foreground">{content.complexity?.explanation}</p>
      </ContentSection>

      {/* Interview Preparation */}
      <ContentSection 
        title="Interview Preparation" 
        icon={<GraduationCap className="w-5 h-5" />}
        delay={0.4}
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-primary font-medium mb-3 flex items-center gap-2">
              <HelpCircle className="w-4 h-4" /> Common Interview Questions
            </h4>
            <ul className="space-y-2">
              {content.interviewPrep?.commonQuestions?.map((question, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-primary mt-1">•</span>
                  {question}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-primary font-medium mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Key Points to Remember
            </h4>
            <ul className="space-y-2">
              {content.interviewPrep?.keyPoints?.map((point, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-success mt-1">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-primary font-medium mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Common Mistakes
            </h4>
            <ul className="space-y-2">
              {content.interviewPrep?.commonMistakes?.map((mistake, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-destructive mt-1">⚠</span>
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ContentSection>
    </motion.div>
  );
}
