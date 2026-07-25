import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How is ScalWise different from other agencies?",
      a: "We don't sell disconnected services. Every part of your growth system — ads, content, branding, website, SEO, automation, analytics — is built to work together toward one outcome: measurable business growth.",
    },
    {
      q: "What's your pricing model?",
      a: "It depends on scope — some clients work with us on a monthly retainer, others on a project basis for a specific build. We'll recommend the right structure after your strategy call.",
    },
    {
      q: "How long until we see results?",
      a: "Paid media signals move within weeks. Organic systems like SEO and content typically compound over 3–6 months. We'll set expectations clearly before you commit to anything.",
    },
    {
      q: "Do you work with businesses outside these industries?",
      a: "Our core focus is startups, personal brands, healthcare, real estate, D2C, SaaS, and high-ticket service providers — but we evaluate every business on fit, not just industry.",
    },
    {
      q: "What happens on the strategy call?",
      a: "We look at where your growth is currently bottlenecked, ask direct questions about your business, and tell you honestly whether we think we can move the needle — no generic pitch deck.",
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto">
      <div className="mb-12 relative inline-block self-start">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative z-10">
          Frequently asked
        </h2>
        <div className="absolute -bottom-3 left-1/2 w-24 h-2 bg-white/20 rounded-full opacity-90 transform -rotate-2"></div>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 md:px-8 py-5 md:py-6 text-left"
              >
                <span className="text-white font-bold text-sm md:text-base">{faq.q}</span>
                <Plus
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 md:px-8 pb-6 md:pb-7 text-gray-400 text-sm leading-relaxed font-medium">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
