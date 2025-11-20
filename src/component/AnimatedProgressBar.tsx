import React from "react";
import { motion } from "framer-motion";

// Define interface for props
interface AnimatedProgressBarProps {
  value: number; // Progress value 0-100
  label: string;
  color?: string; // Optional bar color
  transition?: object; // Framer Motion transition
  className?: string; // Optional additional classes
}

const AnimatedProgressBar: React.FC<AnimatedProgressBarProps> = ({
  value,
  label,
  color = "#ff083e",
  transition = { type: "spring", stiffness: 120, damping: 15 },
  className = "",
}) => {
  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex justify-between mb-1 text-sm text-gray-300">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={transition}
        />
      </div>
    </div>
  );
};

export default AnimatedProgressBar;
