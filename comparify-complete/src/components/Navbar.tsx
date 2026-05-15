import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0B0D]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#4D7CFE] flex items-center justify-center font-bold text-xl">
            C
          </div>

          <div>
            <h1 className="font-bold text-xl tracking-tight">
              Comparify
            </h1>

            <p className="text-zinc-500 text-sm">
              Decision Intelligence
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-zinc-400">
          <Link href="/">Home</Link>
          <Link href="/compare">Compare</Link>
          <Link href="/profile">Memory</Link>
        </nav>

        <button className="bg-[#121316] border border-white/5 px-5 py-3 rounded-2xl hover:bg-[#1A1C21] transition">
          Sign In
        </button>
      </div>
    </header>
  )
}