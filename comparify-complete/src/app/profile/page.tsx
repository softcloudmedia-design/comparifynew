import Navbar from '../../components/Navbar'

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#0B0B0D] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-[#121316] border border-white/5 rounded-[36px] p-10 mb-10">
          <p className="text-[#4D7CFE] uppercase tracking-[0.2em] text-sm mb-5">
            AI Memory
          </p>

          <h1 className="text-6xl font-bold mb-8">
            Your Decision Profile
          </h1>

          <p className="text-zinc-400 text-xl leading-10 max-w-4xl">
            Comparify learns your preferences over time to provide
            increasingly personalized recommendations and reduce purchase regret.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8">
            <h2 className="text-3xl font-bold mb-8">
              Personality Signals
            </h2>

            <div className="space-y-6">
              {[
                ['Best Value Focus', '84%'],
                ['Performance Driven', '91%'],
                ['Minimalist Taste', '76%'],
                ['Luxury Bias', '42%'],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="flex justify-between mb-2">
                    <p className="text-zinc-400">{label}</p>
                    <p>{value}</p>
                  </div>

                  <div className="h-3 rounded-full bg-[#1A1C21] overflow-hidden">
                    <div
                      className="h-full bg-[#4D7CFE] rounded-full"
                      style={{ width: value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8">
            <h2 className="text-3xl font-bold mb-8">
              Learned Preferences
            </h2>

            <div className="space-y-5 text-zinc-300 text-lg leading-8">
              <p>• Prefers long-term value over hype purchases</p>
              <p>• Strong interest in gaming and technology</p>
              <p>• Enjoys emotional and character-driven movies</p>
              <p>• Prioritizes clean and minimalist aesthetics</p>
              <p>• Tends to avoid overpriced flagship products</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}