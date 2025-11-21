"use client";
import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectFormData } from "./GitRepoLayout";
import { X } from "lucide-react";

interface AddProjectProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProjectFormData) => void;
}

interface FileWithPath extends File {
  webkitRelativePath: string;
}

const AddProjectModal: React.FC<AddProjectProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<ProjectFormData>({
    projectType: "new",
    projectName: "",
    projectDescription: "",
    gitRepoLink: "",
    projectUploadFiles: [],
    selectedAITask: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files) as FileWithPath[];
      setFormData((prev) => {
        let projectName = prev.projectName;

        if (prev.projectType === "new" && filesArray.length > 0) {
          const firstFilePath = filesArray[0].webkitRelativePath;
          if (firstFilePath) {
            const folderName = firstFilePath.split("/")[0];
            projectName = folderName;
          }
        }

        return { ...prev, projectUploadFiles: filesArray, projectName };
      });
    }
  };

 const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  try {
    if (!formData.selectedAITask) throw new Error("Select an AI Task first");

    // 1️⃣ Prepare files for AI
    const fileData = await Promise.all(
      formData.projectUploadFiles.map(async (file) => {
        const content = await file.text();
        return { name: file.webkitRelativePath || file.name, content };
      })
    );

    // 2️⃣ Call AI analysis
    const aiResponse = await fetch("/api/analyzeProject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectFiles: fileData, task: formData.selectedAITask }),
    });

    const aiData = await aiResponse.json();

    if (!aiResponse.ok) throw new Error(aiData.error || "AI analysis failed");

    alert(`AI Analysis Complete:\n${aiData.result}`);

    // --- 3️⃣ GitHub Upload ---
const token = localStorage.getItem("github_token");
if (!token) throw new Error("GitHub token not found. Login first.");

if (formData.projectType === "new") {
  const createRes = await fetch("https://api.github.com/user/repos", {
    method: "POST",
    headers: {
      Authorization: `token ${token}`,
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
    },
    body: JSON.stringify({
      name: formData.projectName,
      description: formData.projectDescription || "",
      private: false,
    }),
  });

  const createData = await createRes.json();
  if (!createRes.ok) throw new Error(createData.message || "Repo creation failed");

  const repoFullName = createData.full_name;

  // 3.1 ADD .gitignore AUTOMATICALLY
  const gitignoreContent = `
node_modules/
dist/
build/
.next/
out/
.env
.env.local
.env.development
.env.production
.env.test
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.DS_Store
`;

  await fetch(`https://api.github.com/repos/${repoFullName}/contents/.gitignore`, {
    method: "PUT",
    headers: {
      Authorization: `token ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: "Add .gitignore to ignore node_modules",
      content: btoa(unescape(encodeURIComponent(gitignoreContent))),
    }),
  });

  // 3.2 Upload project files (skipping node_modules)
  for (const file of formData.projectUploadFiles) {
    const path = file.webkitRelativePath || file.name;

    if (path.startsWith("node_modules")) continue;

    const content = await file.text();

    await fetch(`https://api.github.com/repos/${repoFullName}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `token ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Add ${path}`,
        content: btoa(unescape(encodeURIComponent(content))),
      }),
    });
  }

  alert(`Project "${formData.projectName}" uploaded successfully!`);
}


    onSubmit(formData);
    onClose();
  } catch (err: any) {
    alert(`Error: ${err.message}`);
    console.error(err);
  } finally {
    setLoading(false);
  }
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

        <h2 className="text-xl font-bold text-white mb-4">{loading ? "Uploading..." : "Add Project"}</h2>

        {/* Project Type Selector */}
        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium text-white">Project Type</label>
          <select
            name="projectType"
            value={formData.projectType}
            onChange={(e) =>
              setFormData({ ...formData, projectType: e.target.value as "new" | "existing" })
            }
            className="w-full px-3 py-2 rounded-lg cursor-pointer text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
          >
            <option value="new">New Project</option>
            <option value="existing">Existing Project</option>
          </select>
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {formData.projectType === "new" && (
              <motion.div
                key="new-project"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-4 overflow-hidden"
              >
                <div>
                  <label className="block mb-1 text-sm font-medium text-white">Project Name</label>
                  <input
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
                    required
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium text-white">Project Description</label>
                  <input
                    type="text"
                    name="projectDescription"
                    value={formData.projectDescription}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
                    disabled={loading}
                  />
                </div>
              </motion.div>
            )}

            {formData.projectType === "existing" && (
              <motion.div
                key="existing-project"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-4 overflow-hidden"
              >
                <div>
                  <label className="block mb-1 text-sm font-medium text-white">GitHub Repo Link</label>
                  <input
                    type="text"
                    name="gitRepoLink"
                    value={formData.gitRepoLink}
                    onChange={handleChange}
                    className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
                    placeholder="https://github.com/user/repo"
                    required
                    disabled={loading}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div layout className="mt-4">
            <label className="block mb-1 text-sm font-medium text-white">
              Upload Project {formData.projectType === "new" ? "Folder" : "Files"}
            </label>
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="w-full px-3 py-2 rounded-lg text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
              required
              disabled={loading}
              {...(formData.projectType === "new" ? { webkitdirectory: "true" } : {})}
            />
          </motion.div>

          {/* AI Task */}
          <motion.div layout className="mt-4">
            <label className="block mb-1 text-sm font-medium text-white">AI Task</label>
            <select
              name="selectedAITask"
              value={formData.selectedAITask}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg cursor-pointer text-white bg-neutral-800 border border-[#ff083e] focus:outline-none focus:ring-2 focus:ring-[#ff083e]"
              required
              disabled={loading}
            >
              <option value="">Select AI Task</option>
              <option value="SEO">SEO</option>
              <option value="CodeReadability">Code Readability</option>
            </select>
          </motion.div>

          <motion.button
            layout
            type="submit"
            className="w-full py-2 mt-4 cursor-pointer rounded-lg bg-[#ff083e] hover:bg-[#ff365e] text-white font-semibold transition duration-300 flex justify-center items-center gap-2"
            disabled={loading}
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
            )}
            {loading ? "Uploading..." : formData.projectType === "new" ? "Create New Project" : "Update Existing Project"}
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default AddProjectModal;
