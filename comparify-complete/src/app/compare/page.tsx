import Navbar from '../../components/Navbar'

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-[#0B0B0D] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-[#121316] border border-white/5 rounded-[36px] p-10 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 mb-10">
            <div>
              <p className="text-[#4D7CFE] text-sm tracking-[0.2em] uppercase mb-4">
                Best Overall
              </p>

              <h1 className="text-6xl font-bold mb-5">
                9800X3D
              </h1>

              <p className="text-zinc-400 text-xl">
                Better gaming performance and stronger long-term value
              </p>
            </div>

            <div className="text-left lg:text-right">
              <p className="text-zinc-500 mb-2">
                Recommendation Score
              </p>

              <h2 className="text-8xl font-bold">
                95%
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-5 mb-10">
            {[
              ['Performance', '96'],
              ['Best Value', '95'],
              ['Confidence', '97'],
              ['Efficiency', '92'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="bg-[#1A1C21] rounded-3xl p-6 border border-white/5"
              >
                <p className="text-zinc-500 mb-2">
                  {label}
                </p>

                <h3 className="text-5xl font-bold">
                  {value}
                </h3>
              </div>
            ))}
          </div>

          <p className="text-zinc-300 text-xl leading-10 max-w-5xl">
            The 9800X3D is the better gaming-focused purchase due to stronger
            gaming performance, better efficiency, and superior long-term value,
            while the 9900X remains stronger for heavy productivity workloads.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8">
            <h2 className="text-3xl font-bold mb-8">
              Why It Won
            </h2>

            <div className="space-y-6 text-zinc-300 leading-8 text-lg">
              <p>• Better gaming benchmarks across most modern titles</p>
              <p>• Superior efficiency and thermals</p>
              <p>• Stronger community sentiment and ownership satisfaction</p>
              <p>• Better price-to-performance ratio</p>
            </div>
          </div>

          <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8">
            <h2 className="text-3xl font-bold mb-8">
              Follow-Up Questions
            </h2>

            <div className="space-y-5">
              {[
                'Do you mainly game or work?',
                'Will you stream or edit videos?',
                'Do you prioritize efficiency?',
              ].map((question) => (
                <div
                  key={question}
                  className="bg-[#1A1C21] border border-white/5 rounded-2xl p-5"
                >
                  {question}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}