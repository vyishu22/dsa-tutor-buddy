import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface ContentSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  delay?: number;
}

export function ContentSection({ title, icon, children, delay = 0 }: ContentSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="section-card"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      </div>
      <div className="text-foreground/90">{children}</div>
    </motion.div>
  );
}
