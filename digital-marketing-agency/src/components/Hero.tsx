import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <div className="flex flex-col items-start mt-16 md:mt-24 relative max-w-4xl">
      <h1 className="text-5xl sm:text-6xl md:text-[5rem] lg:text-[5.5rem] font-extrabold leading-[1.05] tracking-tight w-full">
        <span className="block text-white mb-2">Design,</span>
        <span
          className="block mb-2"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.4)',
            color: 'transparent'
          }}
        >
          Development &
        </span>
        <span className="block text-white relative">
          Digital Marketing
          <div className="absolute -bottom-6 left-1/2 h-2 w-48 bg-white/20 rounded-full opacity-80" style={{ transform: 'rotate(-2deg)' }}></div>
        </span>
      </h1>
      <p className="mt-12 text-xl md:text-2xl text-gray-300 font-medium">
        We will help you get more business
      </p>

      <div className="absolute right-0 bottom-0 md:-right-24 md:bottom-12 flex flex-col items-center gap-2 text-gray-400 rotate-90 md:rotate-0">
        <span className="text-xs uppercase tracking-widest -rotate-90 md:rotate-0 mb-6 md:mb-0">Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </div>
  );
}
