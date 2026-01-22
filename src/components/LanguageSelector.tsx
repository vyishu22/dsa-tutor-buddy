import { motion } from "framer-motion";
import { PROGRAMMING_LANGUAGES, type ProgrammingLanguage } from "@/lib/topics";

interface LanguageSelectorProps {
  selectedLanguage: ProgrammingLanguage | null;
  onSelect: (language: ProgrammingLanguage) => void;
}

export function LanguageSelector({ selectedLanguage, onSelect }: LanguageSelectorProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-bold">
          2
        </span>
        Choose Programming Language
      </h2>
      <div className="flex flex-wrap gap-3">
        {PROGRAMMING_LANGUAGES.map((lang, index) => (
          <motion.button
            key={lang.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(lang)}
            className={`topic-chip flex items-center gap-2 px-6 ${
              selectedLanguage?.id === lang.id ? "active" : ""
            }`}
          >
            <span className="text-lg">{lang.icon}</span>
            <span>{lang.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
