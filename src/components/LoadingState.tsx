import { motion } from "framer-motion";

export function LoadingState() {
  return (
    <div className="space-y-6 mt-8">
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="section-card"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg loading-shimmer" />
            <div className="h-6 w-48 rounded loading-shimmer" />
          </div>
          <div className="space-y-3">
            <div className="h-4 w-full rounded loading-shimmer" />
            <div className="h-4 w-4/5 rounded loading-shimmer" />
            <div className="h-4 w-3/4 rounded loading-shimmer" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
