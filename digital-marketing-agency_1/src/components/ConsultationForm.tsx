import { User, Mail } from 'lucide-react';

export default function ConsultationForm() {
  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 w-full max-w-4xl mx-auto shadow-2xl mt-8 relative overflow-hidden">
      {/* subtle gradient glow behind the form */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[50px] bg-white/10 blur-[50px]"></div>

      <p className="text-sm md:text-base text-gray-300 mb-2 font-medium">
        We are going to create a result driven optimal marketing strategy for your business
      </p>
      <h2 className="text-2xl md:text-[1.75rem] font-bold text-white mb-8 leading-tight">
        Free 30 minute Digital Marketing Consultation
      </h2>

      <div className="flex flex-col md:flex-row gap-4 items-stretch">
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

        <button className="bg-white/20 border border-white/20 backdrop-blur-md px-8 py-3.5 rounded-full text-white font-bold hover:bg-white/30 transition-all whitespace-nowrap shadow-lg">
          Request a Quote
        </button>
      </div>
    </div>
  );
}
