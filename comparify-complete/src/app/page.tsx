import Navbar from '../components/Navbar'
import SearchHero from '../components/SearchHero'
import RecommendationCard from '../components/RecommendationCard'
import ProfileInsights from '../components/ProfileInsights'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B0B0D] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <SearchHero />

        <section className="flex gap-4 overflow-x-auto mb-10">
          {[
            'Tech',
            'Movies',
            'Cars',
            'Gaming',
            'Travel',
            'Finance',
            'Luxury',
            'Fitness',
          ].map((item) => (
            <button
              key={item}
              className="bg-[#121316] border border-white/5 px-6 py-4 rounded-2xl whitespace-nowrap hover:bg-[#1A1C21] transition"
            >
              {item}
            </button>
          ))}
        </section>

        <RecommendationCard />

        <section className="grid lg:grid-cols-2 gap-8 mt-8">
          <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8">
            <p className="text-zinc-500 text-sm tracking-[0.2em] uppercase mb-5">
              Movie Match
            </p>

            <h2 className="text-5xl font-bold mb-5">
              A Star Is Born
            </h2>

            <p className="text-[#4D7CFE] text-7xl font-bold mb-8">
              93%
            </p>

            <p className="text-zinc-300 text-lg leading-9">
              You usually prefer emotional storytelling over action-heavy films.
              Your listening history suggests strong interest in acoustic and country music.
            </p>
          </div>

          <ProfileInsights />
        </section>

        <section className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-zinc-500 text-sm tracking-[0.2em] uppercase mb-3">
                Trending
              </p>

              <h2 className="text-5xl font-bold">
                Popular Decisions
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Tesla Model 3 vs BYD Seal',
              'Best OLED TV under $2000',
              'Best value CPU in 2026',
              'Most recommended gaming laptop',
              'Should I upgrade my monitor?',
              'Top long-term luxury SUV',
            ].map((item) => (
              <div
                key={item}
                className="bg-[#121316] border border-white/5 rounded-[32px] p-8 hover:bg-[#15171C] transition"
              >
                <h3 className="text-2xl font-semibold leading-tight mb-5">
                  {item}
                </h3>

                <p className="text-zinc-500 leading-8">
                  Personalized recommendation analysis and value scoring.
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}