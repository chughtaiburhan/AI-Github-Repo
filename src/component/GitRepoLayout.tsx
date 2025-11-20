import { FolderPlus, List } from "lucide-react";
import AnimatedProgressBar from "./AnimatedSeoProgress";
import Avatar from "@/component/Avatar";
import Button from "@/component/Button";

// 5. GitRepoLayout (Main Content)
const GitRepoLayout = () => {
  return (
    <div className="my-8 lg:my-16 w-full flex-col space-y-16">
      {/* Header */}
      <div className="flex flex-col space-y-4 lg:flex-row lg:space-y-0 px-5 xl:px-10 justify-between items-center lg:text-left border border-gray-500 rounded-xl py-4 lg:py-2">
        <h2 className="text-md md:text-lg lg:text-xl xl:text-2xl text-white flex items-center gap-x-2 transition duration-500 cursor-pointer hover:-translate-x-1 hover:-translate-y-1">
          <List size={24} className=" h-3 w-3 md:h-5 md:w-5 text-[#ff083e] hover:text-[#ff365e]" /> 
          Feed
        </h2>
        
        <Button
          color="danger" 
          variant="shadow"
          className="relative w-full lg:w-auto bg-[#ff083e] hover:bg-[#ff365e] transition duration-500 text-white px-5 py-2 rounded-lg flex items-center justify-center active:scale-95 active:shadow-inner cursor-pointer"
        >
          <FolderPlus size={20} className="mr-1 h-4 w-4" />
          <span className="text-sm">
          Add Project
          </span>
        </Button>   
      </div>

      {/* User post / repo card */}
      <div className="flex flex-col justify-center items-start px-5 border border-gray-500 rounded-xl py-5 space-y-10">
        
        {/* User Info */}
        <div className="flex items-center justify-start gap-x-3">
          <Avatar 
            isBordered 
            size="md"
            className="h-14 w-14 rounded-xl border-gray-500 border-2 cursor-pointer hover:border-[#ff365e] transition duration-500"
            src="/avatars/u1.JPG" 
          />
          <div className="flex-1 transition duration-500 cursor-pointer">
            <h4 className="hover:text-gray-400 font-semibold transition duration-500 ">John Doe</h4>
            <p className="text-xs text-gray-500 hover:text-gray-700 transition duration-500 ">13 hours ago</p>
          </div>
        </div>

        {/* Repo / Post Card */}
        <div className="flex flex-col sm:flex-row items-start justify-start gap-x-5 gap-y-5 border border-gray-500 w-full rounded-xl py-5 px-5 bg-neutral-900/50">
          <Avatar
            size="md"
            className="h-14 w-14 rounded-xl border-gray-500 border-2 cursor-pointer hover:border-[#ff365e] transition duration-500 flex-shrink-0"
            src="/avatars/u1.JPG" 
          />

          <div className="flex-1 transition duration-500 cursor-pointer">
            <h5 className="hover:text-gray-400 font-bold text-lg transition duration-500 ">Landry Chretien / ai-gitter-project</h5>
            <p className="text-sm text-gray-400 pt-1 transition duration-500  hover:text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque maiores voluptatibus quod ea in ipsum omnis numquam, quae tempore facilis?
            </p>

            <div className="flex flex-wrap gap-x-4 pt-3">
              <span className="text-xs font-semibold text-gray-300 bg-gray-700/50 px-2 py-0.5 rounded-full hover:text-[#ff083e] transition-colors">#Typescript</span>
              <span className="text-xs font-semibold text-gray-300 bg-gray-700/50 px-2 py-0.5 rounded-full hover:text-[#ff083e] transition-colors">#Javascript</span>
              <span className="text-xs font-semibold text-gray-300 bg-gray-700/50 px-2 py-0.5 rounded-full hover:text-[#ff083e] transition-colors">#React</span>
            </div>

            {/* Progress Bars */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-5 pt-6">
              <div className='w-full sm:w-[45%] '>
                <AnimatedProgressBar
                  value={70} 
                  label="SEO Progress" 
                  color="#ff083e" 
                  transition={{ type: "spring", stiffness: 120, damping: 15 }} 
                />
              </div>
              <div className='w-full sm:w-[45%]'>
                <AnimatedProgressBar
                  value={50} 
                  label="Code Reusability" 
                  color="#ff083e" 
                  transition={{ type: "spring", stiffness: 120, damping: 15 }} 
                />
              </div>
              <div className='w-full sm:w-[45%]'>
                <AnimatedProgressBar
                  value={90} 
                  label="Code Type (Static/Dynamic)" 
                  color="#ff083e" 
                  transition={{ type: "spring", stiffness: 120, damping: 15 }} 
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GitRepoLayout;