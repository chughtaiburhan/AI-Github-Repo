import { motion, Transition } from "framer-motion";

export type AnimatedProgressBarProps = {
  value: number; // 0-100
  label?: string;
  color?: string;
  className?: string;
  barClassName?: string;
  labelClassName?: string;
  transition?: Transition; // optional transition prop
};

const MIN_PROGRESS_VALUE = 0;
const MAX_PROGRESS_VALUE = 100;

export default function AnimatedProgressBar({
  value,
  label,
  color = "#6366f1",
  className = "",
  barClassName = "",
  labelClassName = "",
  transition,
}: AnimatedProgressBarProps) {
  const clampedValue = Math.max(MIN_PROGRESS_VALUE, Math.min(MAX_PROGRESS_VALUE, value));

  // Default spring transition if not passed as prop
  const springTransition: Transition = transition ?? {
    type: "spring",
    damping: 10,
    mass: 0.75,
    stiffness: 100,
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className={`mb-1 font-medium text-sm transition duration-500  hover:text-gray-700 ${labelClassName}`}>{label}</div>
      )}
      <div className="relative h-3 w-full overflow-hidden rounded border bg-background transition duration-500  hover:text-gray-700">
        <motion.div
          initial={{ width: `${MIN_PROGRESS_VALUE}%` }}
          animate={{ width: `${clampedValue}%` }}
          transition={springTransition}
          className={`h-full rounded ${barClassName}`}
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}
