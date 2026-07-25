import { ArrowUpRight, TrendingUp, Users, Target } from 'lucide-react';

export default function CaseStudies() {
  const cases = [
    {
      client: "Northline Clinics",
      industry: "Healthcare",
      result: "3.4x ROAS",
      detail: "Paid + local SEO system across 6 locations",
      icon: TrendingUp,
    },
    {
      client: "Verve Realty Group",
      industry: "Real Estate",
      result: "212% Leads",
      detail: "Funnel rebuild, CRM automation & retargeting",
      icon: Users,
    },
    {
      client: "Kaido Fitness",
      industry: "D2C / Fitness",
      result: "5.1x Revenue",
      detail: "Brand refresh, content engine & Meta Ads scale",
      icon: Target,
    },
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto">
      <div className="mb-12 relative inline-block self-start">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative z-10">
          Case studies
        </h2>
        <div className="absolute -bottom-3 left-1/2 w-24 h-2 bg-white/20 rounded-full opacity-90 transform -rotate-2"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cases.map((c, i) => {
          const Icon = c.icon;
          return (
            <div
              key={i}
              className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-lg p-8 rounded-3xl flex flex-col h-full shadow-2xl hover:from-white/15 hover:to-white/10 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-300" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>

              <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">{c.result}</div>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6">{c.industry}</p>

              <h3 className="text-lg font-bold text-white mb-2">{c.client}</h3>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">{c.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
