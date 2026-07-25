export default function Steps() {
  const steps = [
    {
      number: "01",
      text: "Schedule your complimentary\nMarketing Strategy Session",
      color: "text-gray-300",
      bg: "bg-white/5"
    },
    {
      number: "02",
      text: "Get your Free marketing\nStrategy plan",
      color: "text-gray-300",
      bg: "bg-white/5"
    },
    {
      number: "03",
      text: "Work with us to grow your business\nand get more customers",
      color: "text-gray-300",
      bg: "bg-white/5"
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full max-w-5xl mx-auto pt-8">
      {/* Left Column: List */}
      <div className="flex flex-col gap-10">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-6">
            <div className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center text-xl font-bold bg-gradient-to-br ${step.bg} border border-white/5 shadow-inner ${step.color}`}>
              {step.number}
            </div>
            <p className="text-gray-300 font-medium whitespace-pre-line text-sm md:text-base leading-relaxed">
              {step.text}
            </p>
          </div>
        ))}
      </div>

      {/* Right Column: Heading */}
      <div className="relative">
        <h2 className="text-4xl md:text-[3.5rem] lg:text-[4rem] leading-[1.1] font-extrabold text-white">
          3 Easy steps
          <div className="h-2 w-40 md:w-56 bg-white/20 rounded-full mt-2 mb-6 transform -rotate-1 opacity-90"></div>
          to grow your<br/>
          business with<br/>
          Scalewise
        </h2>
      </div>
    </div>
  );
}
