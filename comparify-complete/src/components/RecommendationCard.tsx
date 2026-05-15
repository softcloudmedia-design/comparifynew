export default function RecommendationCard() {
  return (
    <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">
        <div>
          <p className="text-[#4D7CFE] font-semibold text-sm tracking-[0.2em] uppercase mb-4">
            Best Value Recommendation
          </p>

          <h2 className="text-5xl font-bold tracking-tight mb-3">
            RTX 5080
          </h2>

          <p className="text-zinc-400 text-lg">
            Best long-term gaming purchase for most users
          </p>
        </div>

        <div className="text-left lg:text-right">
          <p className="text-zinc-500 mb-2">
            Recommendation Score
          </p>

          <h3 className="text-7xl font-bold">
            96%
          </h3>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-10">
        {[
          ['Performance', '91'],
          ['Best Value', '94'],
          ['Confidence', '97'],
          ['Longevity', '90'],
        ].map(([label, value]) => (
          <div
            key={label}
            className="bg-[#1A1C21] border border-white/5 rounded-3xl p-6"
          >
            <p className="text-zinc-500 mb-2 text-sm">
              {label}
            </p>

            <h4 className="text-4xl font-bold">
              {value}
            </h4>
          </div>
        ))}
      </div>

      <p className="text-zinc-300 text-lg leading-9 max-w-4xl">
        The RTX 5080 currently offers substantially better long-term value
        than the 5090 due to stronger price-to-performance efficiency,
        lower pricing pressure, and better real-world gaming value for most users.
      </p>
    </div>
  )
}