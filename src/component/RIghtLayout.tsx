import Avatar from "@/component/Avatar";
import { Activity } from "lucide-react"; // ← added icon

// 7. RIghtLayout (Right Panel)
const RIghtLayout = () => {
  return (
    <div className='w-full flex-col py-3 justify-start items-center'>
      <h2 className='text-xl font-semibold text-white mb-5 hidden lg:block'>
        Activity Feed
      </h2>

      <div className='space-y-4'>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className='bg-black/30 backdrop-blur-md p-3 rounded-xl 
                       border border-white/5 hover:border-[#ff083e] 
                       transition duration-300 cursor-pointer'
          >
            <div className='flex items-center gap-2'>
              
              {/* Activity Icon */}
              <Activity className="h-4 w-4 text-[#ff083e]  transition duration-500 cursor-pointer hover:-translate-x-1 hover:-translate-y-1" />

              <Avatar
                size="sm"
                src={`/avatars/u1.JPG`}
                className='h-8 w-8 rounded-lg'
              />

              <span className='text-sm font-medium text-white'>
                User {i} updated repo
              </span>
            </div>

            <p className='text-xs text-gray-400 pt-1 pl-1'>
              Pushed 3 new commits to the main branch.
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default RIghtLayout;
