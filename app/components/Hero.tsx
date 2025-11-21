export default function Hero() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        {/* Left side */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-slate-800 bg-slate-900/80 rounded-full text-xs text-slate-300">
            <span className="inline-flex h-1.5 w-1.5 bg-emerald-300 rounded-full"/>
            <span>Powerful payments infrastructure for the internet.</span>
          </div>
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight font-semibold">
            Payments, billing, and payouts for{" "}
            <span className="bg-linear-to-r bg-clip-text text-transparent from-green-500 to-sky-400">
              ambitious products.
            </span>
          </h1>
          {/* Description */}
          <div className="text-sm sm:text-base text-slate-300">
            Build and scale your business with a unified platform for online and in-person payments, subscriptions, and global payouts.
          </div>
          {/* Buttons + smaller text */}
          <div className="flex flex-wrap gap-3 items-center">
            <button className="bg-slate-100 text-slate-900 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full hover:bg-slate-300 transition cursor-pointer">Start now</button>
            <button className="border border-slate-600 rounded-full px-4 py-2 text-xs sm:text-sm hover:border-slate-500 transition cursor-pointer">Contact sales</button>
            <span className="text-xs text-slate-400">No setup fees • Get started in minutes</span>
          </div>
        </div>
        {/* Right card */}
        <div className="relative select-none">
          <div className="absolute -inset-4 z-0 bg-linear-to-br from-green-700/80 via-emerald-500/60 to-sky-400/60 blur-lg opacity-20"/>
          <div className="relative z-10 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl shadow-sky-900/40">
            {/* Top Bar */}
            <div className="flex items-center justify-between text-xs text-slate-300 mb-4">
              Payments overview
              <span className="rounded-full px-2 py-1 bg-slate-800/80 text-[10px] text-slate-200">
                Live
              </span>
            </div>
            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl border border-slate-800 p-3">
                <p className="text-[11px] text-slate-400">Today's volume</p>
                <p className="mt-1 text-lg text-white font-bold">$18,496</p>
                <p className="mt-1 text-[11px] text-green-300">+12.9% vs yesterday</p>
              </div>
              <div className="rounded-xl border border-slate-800 p-3">
                <p className="text-[11px] text-slate-400">Active subscriptions</p>
                <p className="mt-1 text-lg text-white font-bold">3,492</p>
                <p className="mt-1 text-[11px] text-sky-400">+167 this week</p>
              </div>
            </div>
            {/* Payment cards */}
            <div className="space-y-2">
              {["ABDI Inc.", "Airbnb", "Apple Inc.", "Eastwest Studios"].map(
                (name, i) => (
                  <div key={name} className="flex items-center justify-between border border-slate-800 rounded-xl py-2 px-3 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="h-6 w-6 bg-slate-800/80 rounded-full"/>
                      <div>
                        <p className="text-slate-100">{name}</p>
                        <p className="text-slate-500">•••• {4242 + i * 11} • Payment </p>
                      </div>
                    </div>  
                    <div className="text-right">
                      <p className="text-slate-100">
                        {i % 2 === 0 ? "+$249.00" : "+$1,024.00"}
                      </p>
                      <p className="text-slate-500">Succeeded</p>
                    </div>
                  </div>
                )
              )}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}