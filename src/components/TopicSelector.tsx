import { motion } from "framer-motion";
import { DSA_TOPICS, type DSATopic } from "@/lib/topics";

interface TopicSelectorProps {
  selectedTopic: DSATopic | null;
  onSelect: (topic: DSATopic) => void;
}

export function TopicSelector({ selectedTopic, onSelect }: TopicSelectorProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-bold">
          1
        </span>
        Select a DSA Topic
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {DSA_TOPICS.map((topic, index) => (
          <motion.button
            key={topic.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            onClick={() => onSelect(topic)}
            className={`topic-chip flex flex-col items-center gap-1 py-3 ${
              selectedTopic?.id === topic.id ? "active" : ""
            }`}
          >
            <span className="text-xl">{topic.icon}</span>
            <span className="text-xs text-center">{topic.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
