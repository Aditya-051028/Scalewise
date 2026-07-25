import { Settings, Play, Layout, Box } from 'lucide-react';

export default function WhyAgency() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mt-8 w-full max-w-5xl mx-auto">
      {/* Left Side */}
      <div className="flex flex-col">
        <div className="relative inline-block self-start mb-16">
          <h2 className="text-4xl md:text-[4rem] leading-tight font-extrabold text-white">
            Why<br />
            Scalewise
          </h2>
          <div className="absolute bottom-2 left-1/4 h-2 w-32 bg-white/20 rounded-full transform -rotate-2"></div>
        </div>

        {/* Stylized Abstract UI Representation */}
        <div className="relative w-full max-w-sm aspect-square mx-auto lg:mx-0">
          <div className="absolute inset-0 bg-white/5 blur-[80px] rounded-full"></div>
          
          {/* Glass Cards */}
          <div className="absolute top-[20%] left-[10%] w-36 h-36 bg-white/10 border border-white/20 rounded-2xl transform -rotate-12 -skew-x-12 translate-y-4 shadow-2xl flex items-center justify-center backdrop-blur-md z-20 hover:scale-105 transition-transform duration-500">
            <div className="text-5xl font-black text-white tracking-tighter drop-shadow-lg">UX</div>
          </div>
          
          <div className="absolute top-[35%] left-[30%] w-36 h-36 bg-[#1a2130]/80 border border-white/20 rounded-2xl transform -rotate-12 -skew-x-12 translate-x-4 -translate-y-4 shadow-2xl flex items-center justify-center backdrop-blur-md z-30 hover:scale-105 transition-transform duration-500">
            <div className="text-5xl font-black text-gray-300 tracking-tighter">UI</div>
          </div>

          {/* Floating UI Elements */}
          <div className="absolute top-[10%] left-[60%] w-12 h-12 bg-white/10 rounded-xl transform rotate-12 flex items-center justify-center border border-white/20 backdrop-blur-sm z-10">
            <Settings className="w-6 h-6 text-gray-300" />
          </div>
          
          <div className="absolute bottom-[20%] left-[5%] w-14 h-14 bg-white/5 rounded-xl transform -rotate-6 flex items-center justify-center border border-white/10 backdrop-blur-sm z-40">
            <Play className="w-6 h-6 text-gray-400" />
          </div>
          
          <div className="absolute bottom-[10%] right-[20%] w-16 h-16 bg-white/10 rounded-xl transform rotate-6 flex items-center justify-center border border-white/20 backdrop-blur-sm z-10">
            <Layout className="w-7 h-7 text-gray-300" />
          </div>

          <div className="absolute top-[5%] left-[20%] w-10 h-10 bg-white/5 rounded-lg transform -rotate-12 flex items-center justify-center border border-white/10 backdrop-blur-sm z-10">
             <Box className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col gap-8 pt-4 lg:pt-8">
        <p className="text-white text-lg md:text-xl font-semibold leading-relaxed">
          Take your business to the next level by working with seasoned digital marketing specialists, to create, implement and optimize your digital marketing strategy.
        </p>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
          Because we truly want to provide results we are selective in the clients we take on.
        </p>
        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-4 font-medium">
          If we decide to work together we will use our superstar team of developers, data analysts, conversion optimization specialists and media buyers to GROW your business to new heights.
        </p>

        <div>
          <button className="bg-white/10 border border-white/20 backdrop-blur-md px-8 py-3.5 rounded-full text-white text-sm font-bold hover:bg-white/20 transition-all shadow-lg">
            Learn More About US
          </button>
        </div>
      </div>
    </div>
  );
}
