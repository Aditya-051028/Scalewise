export default function Services() {
  const services = [
    {
      title: "Creative",
      items: ["Branding/logo design", "Conversion optimization", "Marketing video creation"],
      gradient: "from-white/10 to-white/5 border border-white/10 backdrop-blur-lg" 
    },
    {
      title: "Marketing & Advertising",
      items: ["Google/Youtube Ads", "Facebook Ads", "Linkedin in ads & automation"],
      gradient: "from-white/10 to-white/5 border border-white/10 backdrop-blur-lg" 
    },
    {
      title: "Development",
      items: ["Web design and development", "Mobile design and development", "CRM and funnel set up", "UX/UI Design", "Funnel Creation & Optimization"],
      gradient: "from-white/10 to-white/5 border border-white/10 backdrop-blur-lg" 
    }
  ];

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto">
      <div className="mb-12 relative inline-block self-start">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight relative z-10">
          Services<br/>include
        </h2>
        <div className="absolute -bottom-3 left-1/2 w-24 h-2 bg-white/20 rounded-full opacity-90 transform -rotate-2"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div key={index} className={`bg-gradient-to-br ${service.gradient} p-8 md:p-10 rounded-3xl flex flex-col h-full shadow-2xl`}>
            <h3 className="text-2xl font-bold text-white mb-6">{service.title}</h3>
            <ul className="flex flex-col gap-3.5">
              {service.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm md:text-base text-gray-50 font-medium leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/80 mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
