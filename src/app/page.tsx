"use client";
import GitRepoLayout from "@/component/GitRepoLayout";
import RIghtLayout from "@/component/RIghtLayout";
import Sidebar from "@/component/Sidebar";
import { AnimatePresence, motion } from "framer-motion";
import { List, Menu, X } from "lucide-react";
import React from "react";

// 8. Main Application Component
export default function Page() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isRightPanelOpen, setIsRightPanelOpen] = React.useState(false);

  // Toggle handlers
  const toggleSidebar = () => {
    setIsSidebarOpen(true);
    setIsRightPanelOpen(false); // Close other when opening sidebar
  };
  const toggleRightPanel = () => {
    setIsRightPanelOpen(true);
    setIsSidebarOpen(false); // Close other when opening right panel
  };
  
  // Close the open panel on small screens if the user clicks a second time
  const handleMobileMenuClick = () => {
    if (isSidebarOpen) {
      setIsSidebarOpen(false);
    } else {
      toggleSidebar();
    }
  };
  
  const handleMobileRightClick = () => {
    if (isRightPanelOpen) {
      setIsRightPanelOpen(false);
    } else {
      toggleRightPanel();
    }
  };


  // Framer Motion Variants for mobile slide-in
  const mobilePanelVariants = {
    openLeft: { x: 0, opacity: 1, pointerEvents: "auto" },
    closedLeft: { x: '-100%', opacity: 0, pointerEvents: "none" },
    openRight: { x: 0, opacity: 1, pointerEvents: "auto" },
    closedRight: { x: '100%', opacity: 0, pointerEvents: "none" },
  };

  const MenuIcon = isSidebarOpen ? X : Menu;
  const RightPanelIcon = isRightPanelOpen ? X : List;
  
  // Custom CSS for body and typography (to preserve global styles)
  const globalStyles = `
    body {
      height: 100vh;
      width: 100vw;
      box-sizing: border-box;
      background-color: black;
      color: white;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"; 
      overflow-x: hidden;
    }
    .accordion-red-arrow svg {
      color: #ff083e !important;
    }
  `;
  
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      {/* Mobile Controls Overlay */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex justify-between items-center h-[64px] p-4 bg-neutral-950/90 backdrop-blur-sm border-b border-white/10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMobileMenuClick}
            className="p-2 rounded-full bg-[#ff083e] text-white shadow-lg cursor-pointer"
          >
            <MenuIcon size={24} />
          </motion.button>
          
          <h1 className='text-xl font-semibold cursor-pointer transition duration-500 bg-gradient-to-r from-[#ff083e] to-white bg-clip-text text-transparent'>
            AI GITTER
          </h1>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMobileRightClick}
            className="p-2 rounded-full bg-[#ff083e] text-white shadow-lg cursor-pointer"
          >
            <RightPanelIcon size={24} />
          </motion.button>
      </div>
      
      {/* Main Layout Container */}
      <div className="h-screen w-full flex overflow-hidden bg-neutral-950 text-white">
        
        <motion.div
  initial={{ x: -240, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ type: "spring", stiffness: 80 }}
  className="hidden lg:block lg:relative top-0 left-0 h-full w-[240px] min-w-[240px] 
             border-r border-dotted border-white/10 p-4 bg-neutral-950"
>
  <Sidebar />
</motion.div>

        
        {/* Mobile Overlay for Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ type: "spring", stiffness: 80 }}
              className="fixed top-0 left-0 h-full w-[240px] min-w-[240px] border-r border-dotted border-white/10 p-4 z-40 bg-neutral-950 block lg:hidden"
            >
              <Sidebar />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content (Middle Panel) */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex-1 px-6 py-4 overflow-y-auto w-full lg:w-auto pt-[64px] lg:pt-4"
        >
          <GitRepoLayout />
        </motion.div>

        {/* Right Layout (Right Panel) - Fixed/Hidden on Mobile, Static/Visible on Desktop */}
        <motion.div
  initial={{ x: 260, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ delay: 0.05, type: "spring", stiffness: 70 }}
  className="hidden lg:block lg:relative top-0 right-0 h-full w-[260px] min-w-[260px] 
             border-l border-dotted border-white/10 p-4 bg-neutral-950"
>
  <RIghtLayout />
</motion.div>

        
        {/* Mobile Overlay for Right Panel */}
        <AnimatePresence>
          {isRightPanelOpen && (
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: "spring", stiffness: 70 }}
              className="fixed top-0 right-0 h-full w-[260px] min-w-[260px] border-l border-dotted border-white/10 p-4 z-40 bg-neutral-950 block lg:hidden"
            >
              <RIghtLayout />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}