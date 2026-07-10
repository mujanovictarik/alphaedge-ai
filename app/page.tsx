export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-bold">AlphaEdge AI</h1>

        <button className="rounded-lg bg-blue-600 px-5 py-2 font-medium hover:bg-blue-500">
          Join Beta
        </button>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <h1 className="max-w-4xl text-6xl font-extrabold leading-tight md:text-7xl">
          Become a Better Trader with AI
        </h1>

        <p className="mt-8 max-w-2xl text-xl text-zinc-400">
          Upload your trades, receive instant AI coaching, discover recurring
          mistakes, and improve with every trade.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold hover:bg-blue-500">
            Join the Beta
          </button>

          <button className="rounded-xl border border-zinc-700 px-8 py-4 text-lg hover:bg-zinc-900">
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="rounded-2xl bg-zinc-900 p-8">
          <h3 className="text-2xl font-bold">📈 AI Trade Analysis</h3>
          <p className="mt-4 text-zinc-400">
            Upload a chart and receive detailed feedback from AI.
          </p>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-8">
          <h3 className="text-2xl font-bold">🧠 Trading Psychology</h3>
          <p className="mt-4 text-zinc-400">
            Discover patterns like revenge trading and FOMO.
          </p>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-8">
          <h3 className="text-2xl font-bold">📊 Performance Dashboard</h3>
          <p className="mt-4 text-zinc-400">
            Track win rate, risk, profit factor and much more.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">
        © 2026 AlphaEdge AI. All rights reserved.
      </footer>
    </main>
  );
}