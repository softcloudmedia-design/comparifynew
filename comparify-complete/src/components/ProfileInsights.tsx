export default function ProfileInsights() {
  const items = [
    ['Best Value Focus', '84%'],
    ['Performance Priority', '91%'],
    ['Minimalist Taste', '76%'],
    ['Luxury Bias', '42%'],
  ]

  return (
    <div className="bg-[#121316] border border-white/5 rounded-[36px] p-8">
      <p className="text-zinc-500 text-sm tracking-[0.2em] uppercase mb-5">
        Your Profile
      </p>

      <h2 className="text-4xl font-bold mb-10">
        Preference Memory
      </h2>

      <div className="space-y-7">
        {items.map(([label, value]) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-zinc-400">
                {label}
              </p>

              <p className="font-semibold">
                {value}
              </p>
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
  )
}