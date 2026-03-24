import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  userName?: string;
  onLogout?: () => void;
}

export function Header({ userName, onLogout }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center py-8 px-4"
    >
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className="text-gradient">AI DSA</span>
          <span className="text-foreground"> Explainer</span>
        </h1>
      </div>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
        Master Data Structures & Algorithms with AI-powered explanations. 
        Perfect for technical interviews and competitive programming.
      </p>
      {userName && onLogout && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <span className="text-sm text-muted-foreground">Signed in as {userName}</span>
          <Button variant="outline" size="sm" onClick={onLogout}>
            Logout
          </Button>
        </div>
      )}
    </motion.header>
  );
}
