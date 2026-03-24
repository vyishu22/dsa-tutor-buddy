import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { TopicSelector } from "@/components/TopicSelector";
import { LanguageSelector } from "@/components/LanguageSelector";
import { GenerateButton } from "@/components/GenerateButton";
import { ContentDisplay } from "@/components/ContentDisplay";
import { LoadingState } from "@/components/LoadingState";
import { useGenerateDSA } from "@/hooks/useGenerateDSA";
import { useAuth } from "@/context/AuthContext";
import type { DSATopic, ProgrammingLanguage } from "@/lib/topics";

const Index = () => {
  const [selectedTopic, setSelectedTopic] = useState<DSATopic | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<ProgrammingLanguage | null>(null);
  const { user, logout } = useAuth();
  const { isLoading, error, content, generate, reset } = useGenerateDSA();

  const handleGenerate = () => {
    if (selectedTopic && selectedLanguage) {
      generate(selectedTopic.name, selectedLanguage.name);
    }
  };

  const handleTopicChange = (topic: DSATopic) => {
    setSelectedTopic(topic);
    if (content) reset();
  };

  const handleLanguageChange = (language: ProgrammingLanguage) => {
    setSelectedLanguage(language);
    if (content) reset();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effect */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container max-w-6xl mx-auto px-4 py-8">
        <Header userName={user?.name} onLogout={logout} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="section-card space-y-8 mt-8"
        >
          <TopicSelector 
            selectedTopic={selectedTopic} 
            onSelect={handleTopicChange} 
          />
          
          <LanguageSelector 
            selectedLanguage={selectedLanguage} 
            onSelect={handleLanguageChange} 
          />

          <GenerateButton
            onClick={handleGenerate}
            disabled={!selectedTopic || !selectedLanguage}
            isLoading={isLoading}
          />
        </motion.div>

        {isLoading && <LoadingState />}

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-center"
          >
            {error}
          </motion.div>
        )}

        {content && selectedLanguage && (
          <ContentDisplay content={content} language={selectedLanguage.id} />
        )}
      </div>
    </div>
  );
};

export default Index;
