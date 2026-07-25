import { User, Mail } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between pt-10">
      <div className="text-2xl font-bold leading-none tracking-tight flex flex-col">
        <span className="text-white">Scale</span>
        <span className="text-gray-400">wise.com</span>
      </div>
      <div className="hidden lg:flex items-center gap-10 text-sm text-gray-300 font-semibold">
        <a href="#" className="hover:text-white transition-colors">About</a>
        <a href="#" className="hover:text-white transition-colors">Services</a>
        <a href="#" className="hover:text-white transition-colors">Portfolio</a>
        <a href="#" className="hover:text-white transition-colors">Our Process</a>
        <a href="#" className="hover:text-white transition-colors">Blog</a>
      </div>
      <button className="bg-white/10 border border-white/20 backdrop-blur-md px-8 py-2.5 rounded-full text-white text-sm font-bold hover:bg-white/20 transition-all">
        Contact
      </button>
    </nav>
  );
}
