// components/GitRepoLayout.tsx
import React, { useState } from "react";
import { FolderPlus, List } from "lucide-react";

import AnimatedProgressBar from "./AnimatedSeoProgress";
import Avatar from "@/component/Avatar";
import Button from "@/component/Button";
import AddProjectModal from "@/component/AddProject";

// Form type
export interface ProjectFormData {
  projectType: "new" | "existing"; // NEW
  projectName?: string;            // optional for existing
  projectDescription?: string;
  gitRepoLink?: string;            // required for existing
  projectUploadFiles: File[];      // uploaded files
  selectedAITask: "SEO" | "CodeReadability" | "";
}


const GitRepoLayout: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleProjectSubmit = (data: ProjectFormData) => {
    console.log("🚀 Submitted Project Data:", data);
    alert(`Starting AI Task: ${data.selectedAITask} for ${data.projectName}`);

    // API / backend trigger goes here
    handleCloseModal();
  };

  return (
    <div className="my-8 lg:my-16 w-full flex-col space-y-16">
      {/* HEADER */}
      <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 px-5 xl:px-10 justify-between items-center border border-gray-500 rounded-xl py-4 lg:py-2">
        <h2 className="text-md md:text-lg lg:text-xl xl:text-2xl text-white flex items-center gap-x-2 transition duration-500 cursor-pointer hover:-translate-x-1 hover:-translate-y-1">
          <List size={24} className="text-[#ff083e]" />
          Feed
        </h2>

        <Button
          color="danger"
          variant="shadow"
          onClick={handleOpenModal}
          className="relative w-full lg:w-auto bg-[#ff083e] hover:bg-[#ff365e] transition duration-500 active:scale-95 cursor-pointer text-white px-5 py-2 rounded-lg flex items-center justify-center "
        >
          <FolderPlus size={20} className="mr-1" />
          <span className="text-sm">Add Project</span>
        </Button>
      </div>

      {/* MAIN POST CARD */}
      <div className="flex flex-col justify-center items-start px-5 border border-gray-500 rounded-xl py-5 space-y-10">
        
        {/* USER INFO */}
        <div className="flex items-center gap-x-3">
          <Avatar
            isBordered
            size="md"
            className="h-14 w-14 rounded-xl border-gray-500 border-2 cursor-pointer hover:border-[#ff365e] transition duration-500"
            src="/avatars/u1.JPG"
          />
          <div className="flex-1 cursor-pointer transition duration-500">
            <h4 className="font-semibold hover:text-gray-400">John Doe</h4>
            <p className="text-xs text-gray-500 hover:text-gray-700">13 hours ago</p>
          </div>
        </div>

        {/* REPO CARD */}
        <div className="flex flex-col sm:flex-row gap-x-5 gap-y-5 border border-gray-500 w-full rounded-xl py-5 px-5 bg-neutral-900/50">
          <Avatar
            size="md"
            className="h-14 w-14 flex-shrink-0 rounded-xl border-gray-500 border-2 cursor-pointer hover:border-[#ff365e]"
            src="/avatars/u1.JPG"
          />

          <div className="flex-1 cursor-pointer">
            <h5 className="font-bold text-lg hover:text-gray-400">
              Landry Chretien / ai-gitter-project
            </h5>

            <p className="text-sm text-gray-400 pt-1 hover:text-gray-700 transition duration-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque maiores voluptatibus quod ea in ipsum omnis numquam.
            </p>

            {/* TAGS */}
            <div className="flex flex-wrap gap-x-4 pt-3">
              {["Typescript", "Javascript", "React"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold text-gray-300 bg-gray-700/50 px-2 py-0.5 rounded-full hover:text-[#ff083e]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* PROGRESS BARS */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-5 pt-6">
              <div className="w-full sm:w-[45%]">
                <AnimatedProgressBar value={70} label="SEO Progress" color="#ff083e" />
              </div>
              <div className="w-full sm:w-[45%]">
                <AnimatedProgressBar value={50} label="Code Reusability" color="#ff083e" />
              </div>
              <div className="w-full sm:w-[45%]">
                <AnimatedProgressBar value={90} label="Code Type (Static/Dynamic)" color="#ff083e" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <AddProjectModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleProjectSubmit}
      />
    </div>
  );
};

export default GitRepoLayout;
