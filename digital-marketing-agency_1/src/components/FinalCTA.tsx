import { ArrowRight, Mail, User } from 'lucide-react';

export default function FinalCTA() {
  return (
    <div className="w-full max-w-5xl mx-auto relative">
      <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[60px] bg-white/10 blur-[60px]"></div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative z-10 mb-4">
          Ready to scale?
        </h2>
        <p className="text-gray-300 text-base md:text-lg font-medium max-w-xl mx-auto mb-10 relative z-10">
          Book a free 30-minute strategy call. We'll tell you honestly whether we're the right fit.
        </p>

        <div className="flex flex-col md:flex-row gap-4 items-stretch max-w-2xl mx-auto relative z-10">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <User className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="First Name"
              className="w-full h-full bg-black/20 text-white rounded-full py-3.5 pl-12 pr-6 outline-none focus:ring-2 focus:ring-white/40 border border-white/10 font-semibold placeholder:text-gray-400 placeholder:font-medium backdrop-blur-sm"
            />
          </div>

          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full h-full bg-black/20 text-white rounded-full py-3.5 pl-12 pr-6 outline-none focus:ring-2 focus:ring-white/40 border border-white/10 font-semibold placeholder:text-gray-400 placeholder:font-medium backdrop-blur-sm"
            />
          </div>

          <button className="bg-white/20 border border-white/20 backdrop-blur-md px-8 py-3.5 rounded-full text-white font-bold hover:bg-white/30 transition-all whitespace-nowrap shadow-lg flex items-center justify-center gap-2 group">
            Book a Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <footer className="mt-16 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-xs font-medium">
        <div className="flex flex-col leading-none">
          <span className="text-gray-300 font-bold text-sm">Scale<span className="text-gray-500">wise.com</span></span>
        </div>
        <p>© {new Date().getFullYear()} ScalWise. All rights reserved.</p>
      </footer>
    </div>
  );
}
