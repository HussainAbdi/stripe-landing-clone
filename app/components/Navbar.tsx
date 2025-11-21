export default function Navbar() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 bg-linear-to-tr rounded-md from-green-700 to-sky-400"/>
          <span className="text-sm font-semibold tracking-tight">
            Stripe Clone
          </span>
        </div>
        <div className="hidden md:flex text-sm items-center gap-8 text-slate-300">
          <button className="hover:text-white transition cursor-pointer">Products</button>
          <button className="hover:text-white transition cursor-pointer">Developers</button>
          <button className="hover:text-white transition cursor-pointer">Pricing</button>
          <button className="hover:text-white transition cursor-pointer">Docs</button>
        </div>
        <div className="flex gap-4 text-sm items-center">
          <button className="hidden sm:inline text-slate-300 hover:text-white transition cursor-pointer">
            Sign in
          </button>
          <button className="rounded-full bg-slate-100 text-xs px-4 py-1.5 text-slate-900 font-semibold hover:bg-slate-300 transition cursor-pointer">
            Sign up
          </button>
        </div>
      </nav>
    </header>
  );
}