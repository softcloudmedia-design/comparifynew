export default function SearchHero() {
  return (
    <section className="mb-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4D7CFE]/10 blur-3xl rounded-full" />

      <div className="relative z-10">
        <p className="text-[#4D7CFE] uppercase tracking-[0.25em] text-sm font-semibold mb-6">
          Personalized AI Recommendations
        </p>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.95] mb-8 max-w-6xl">
          Smarter decisions,
          <br />
          designed around you.
        </h1>

        <p className="text-zinc-400 text-xl leading-10 max-w-3xl mb-12">
          Comparify helps users compare products, entertainment,
          purchases, and lifestyle decisions using AI recommendation intelligence,
          value scoring, confidence analysis, and personalized reasoning.
        </p>

        <div className="bg-[#121316] border border-white/5 rounded-[32px] p-4 flex items-center gap-4 max-w-5xl shadow-2xl shadow-black/30">
          <input
            className="flex-1 bg-transparent outline-none text-xl px-5 text-white"
            placeholder="9800X3D vs 9900X"
          />

          <button className="bg-[#4D7CFE] hover:opacity-90 transition px-8 py-5 rounded-2xl font-semibold text-lg">
            Compare
          </button>
        </div>
      </div>
    </section>
  )
}