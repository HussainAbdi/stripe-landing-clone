// app/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-slate-900/80 mt-10">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 py-6 text-xs text-slate-500 gap-3">
        <p>&copy; {new Date().getFullYear()} Stripe Clone. Not affiliated with Stripe.</p>
        <div className="flex gap-4">
          <button className="hover:text-slate-300 transition">Docs</button>
          <button className="hover:text-slate-300 transition">Privacy</button>
          <button className="hover:text-slate-300 transition">Status</button>
        </div>
      </div>
    </footer>
  );
}
