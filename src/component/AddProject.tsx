"use client";
import React, { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ProjectFormData } from "./GitRepoLayout";
import { X } from "lucide-react";

interface AddProjectProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProjectFormData) => void;
}

const AddProjectModal: React.FC<AddProjectProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<ProjectFormData>({
    projectName: "",
    gitRepoLink: "",
    projectUploadRoute: "",
    selectedAITask: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-neutral-900 rounded-xl shadow-xl w-full max-w-lg p-6 relative border border-[#ff083e]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#ff083e] hover:text-[#ff365e] cursor-pointer"
        >
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold text-white mb-4">Add New Project</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-1 text-sm font-medium text-white">Project Name</label>
            <input
              type="text"
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-white">Git Repo Link</label>
            <input
              type="text"
              name="gitRepoLink"
              value={formData.gitRepoLink}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-white">Project Upload Route</label>
            <input
              type="text"
              name="projectUploadRoute"
              value={formData.projectUploadRoute}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-white ">AI Task</label>
            <select
              name="selectedAITask"
              value={formData.selectedAITask}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg cursor-pointer text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
              required
            >
              <option value="">Select AI Task</option>
              <option value="SEO">SEO</option>
              <option value="CodeReadability">Code Readability</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2 cursor-pointer rounded-lg bg-[#ff083e] hover:bg-[#ff365e] text-white font-semibold transition duration-300"
          >
            Submit Project
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default AddProjectModal;
