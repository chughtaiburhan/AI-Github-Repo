import AccordionDemo from "./AccordionDemo";

// 6. Sidebar (Left Panel)
const Sidebar = () => {
  return (
    <div className='w-full flex-col py-3 justify-start items-center'>
      <h1 className='text-2xl font-semibold cursor-pointer transition duration-500 bg-gradient-to-r from-[#ff083e] to-white hover:from-red-600 hover:to-gray-100 bg-clip-text text-transparent mb-5 hidden lg:block'>
        AI GITTER
      </h1>
      <div className='border-t border-gray-400 border-dashed w-full my-5'></div>
      <AccordionDemo/>
    </div>
  );
}
export default Sidebar;