import AccordionDemo from "./AccordionDemo";
import Login from "./Login";

const Sidebar = () => {
  return (
    <div className="w-full flex flex-col py-3 justify-start items-center bg-black text-[#F7E7C6] min-h-screen">
      <h1 className="text-2xl font-semibold cursor-pointer transition duration-500 bg-gradient-to-r from-[#ff083e] to-white hover:from-red-600 hover:to-gray-100 bg-clip-text text-transparent mb-5 hidden lg:block">
        AI GITTER
      </h1>
      <div className="border-t border-gray-400 border-dashed w-full my-5"></div>

      <AccordionDemo />

      < Login/>
    </div>
  );
};

export default Sidebar;
