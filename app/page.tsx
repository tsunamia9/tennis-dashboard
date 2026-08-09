const stats = [
  { label: "ATP Ranking", value: "#2", detail: "Carlos Alcaraz" },
  { label: "Matches", value: "48", detail: "This season" },
  { label: "Win Rate", value: "81%", detail: "2026 season" },
];

const players = [
  {
    rank: 1,
    name: "Jannik Sinner",
    country: "ITA",
    points: "11,330",
  },
  {
    rank: 2,
    name: "Carlos Alcaraz",
    country: "ESP",
    points: "9,550",
  },
  {
    rank: 3,
    name: "Alexander Zverev",
    country: "GER",
    points: "5,930",
  },
  {
    rank: 4,
    name: "Novak Djokovic",
    country: "SRB",
    points: "5,830",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-[#202825]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#b7f34a] text-sm font-black text-black">
              T
            </div>

            <span className="text-lg font-semibold tracking-tight">
              Tennis<span className="text-[#b7f34a]">.</span>
            </span>
          </div>

          <div className="hidden items-center gap-8 text-sm text-[#8b9490] md:flex">
            <a href="#" className="text-white">
              Dashboard
            </a>
            <a href="#" className="transition hover:text-white">
              Rankings
            </a>
            <a href="#" className="transition hover:text-white">
              Players
            </a>
            <a href="#" className="transition hover:text-white">
              Matches
            </a>
          </div>

          <div className="rounded-full border border-[#202825] px-4 py-2 text-xs text-[#8b9490]">
            ATP / WTA
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#b7f34a]">
            Tennis Analytics
          </p>

          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
            Tennis data,
            <br />
            <span className="text-[#8b9490]">beautifully presented.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#8b9490]">
            Explore player statistics, live rankings, match history and
            head-to-head records in one modern tennis analytics platform.
          </p>

          {/* Search */}
          <div className="mt-10 flex max-w-2xl gap-3">
            <input
              type="text"
              placeholder="Search player..."
              className="w-full rounded-xl border border-[#202825] bg-[#111615] px-5 py-4 text-sm outline-none transition placeholder:text-[#59615d] focus:border-[#b7f34a]"
            />

            <button className="rounded-xl bg-[#b7f34a] px-7 py-4 text-sm font-semibold text-black transition hover:scale-[1.02]">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#202825] bg-[#111615] p-6"
            >
              <p className="text-sm text-[#8b9490]">{stat.label}</p>

              <div className="mt-5 flex items-end justify-between">
                <span className="text-4xl font-semibold">{stat.value}</span>
                <span className="text-xs text-[#8b9490]">{stat.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rankings */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-sm text-[#8b9490]">ATP TOUR</p>
            <h2 className="mt-1 text-2xl font-semibold">
              Current rankings
            </h2>
          </div>

          <button className="text-sm text-[#b7f34a]">
            View all →
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#202825] bg-[#111615]">
          {players.map((player) => (
            <div
              key={player.rank}
              className="grid grid-cols-[50px_1fr_auto] items-center gap-4 border-b border-[#202825] px-6 py-5 last:border-0"
            >
              <span className="text-sm text-[#59615d]">
                {String(player.rank).padStart(2, "0")}
              </span>

              <div>
                <p className="font-medium">{player.name}</p>
                <p className="mt-1 text-xs text-[#8b9490]">
                  {player.country}
                </p>
              </div>

              <span className="text-sm font-medium">
                {player.points}
                <span className="ml-2 text-xs text-[#59615d]">
                  pts
                </span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#202825]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 text-xs text-[#59615d]">
          <span>Tennis Analytics Dashboard</span>
          <span>Built with Next.js & TypeScript</span>
        </div>
      </footer>
    </main>
  );
}
