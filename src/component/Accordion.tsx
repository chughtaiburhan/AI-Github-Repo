import React from "react"; // 👈 Import React
import { AnimatePresence, motion } from "framer-motion"; // 👈 Import motion
import { ChevronRight } from "lucide-react";

// Define the props interface for type safety in TypeScript
interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, children }) => {
  // Use React.useState or destructure useState directly
  const [isOpen, setIsOpen] = React.useState(false); 
  
  return (
    <div className="border-b border-white/5">
      <div
        className="flex justify-between items-center py-3 cursor-pointer hover:bg-white/5 px-2 rounded-md transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium text-white">{title}</span>
        
        {/* Use motion.div for the icon rotation */}
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
          // Tailwind classes can replace 'accordion-red-arrow' if it was for styling 
          // (though the icon itself is styled with text-[#ff083e])
          className="flex-shrink-0" 
        >
          <ChevronRight size={16} className="text-[#ff083e]" />
        </motion.div>
      </div>
      
      {/* AnimatePresence is needed for exit animations */}
      <AnimatePresence initial={false}>
        {isOpen && (
          // The motion.div for the content area
          <motion.div
            key="accordion-content" // Good practice to include a key within AnimatePresence
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {/* Inner div for padding and text styling */}
            <div className="pb-3 pt-1 px-2 text-xs text-gray-400">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccordionItem;