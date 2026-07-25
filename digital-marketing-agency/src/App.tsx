import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ConsultationForm from './components/ConsultationForm';
import Services from './components/Services';
import Steps from './components/Steps';
import WhyAgency from './components/WhyAgency';
import ScrollAnimationCanvas from './components/ScrollAnimationCanvas';

export default function App() {
  return (
    <>
      <ScrollAnimationCanvas />
      <div className="min-h-screen bg-[#0f141e]/80 text-gray-200 overflow-x-hidden selection:bg-teal-500/30 relative">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-8 flex flex-col gap-24 md:gap-32 pb-32">
          <Navbar />
        
        <main className="flex flex-col gap-32">
          <Hero />
          
          <div className="flex justify-center w-full">
            <ConsultationForm />
          </div>
          
          <Services />
          
          <Steps />
          
          <WhyAgency />
        </main>
      </div>
    </div>
    </>
  );
}
