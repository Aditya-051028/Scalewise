import { Quote } from 'lucide-react';

export default function Testimonials() {
  const quotes = [
    {
      text: "ScalWise didn't just run ads for us — they rebuilt how our whole funnel works. The reporting alone changed how we make decisions.",
      name: "Priya Nair",
      role: "Founder, Northline Clinics",
    },
    {
      text: "Every recommendation came with a number attached. No fluff, no guesswork — just a system that kept compounding month over month.",
      name: "Daniel Osei",
      role: "COO, Verve Realty Group",
    },
    {
      text: "We've worked with three agencies before ScalWise. This is the first time marketing and development actually felt like one team.",
      name: "Meera Krishnan",
      role: "CEO, Kaido Fitness",
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto">
      <div className="mb-12 relative inline-block self-start">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative z-10">
          What clients say
        </h2>
        <div className="absolute -bottom-3 left-1/2 w-24 h-2 bg-white/20 rounded-full opacity-90 transform -rotate-2"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quotes.map((q, i) => (
          <div
            key={i}
            className="bg-white/5 border border-white/10 backdrop-blur-lg p-8 rounded-3xl flex flex-col h-full shadow-2xl"
          >
            <Quote className="w-7 h-7 text-gray-500 mb-6" strokeWidth={1.5} />
            <p className="text-sm md:text-base text-gray-200 font-medium leading-relaxed mb-8 flex-1">
              "{q.text}"
            </p>
            <div>
              <p className="text-white font-bold text-sm">{q.name}</p>
              <p className="text-gray-400 text-xs font-medium mt-0.5">{q.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
