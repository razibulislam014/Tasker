export default function Footer() {
  return (
    <footer className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">
      <span>3 Tasks remaining</span>
      <button className="hover:text-slate-600 transition-colors">
        Clear completed
      </button>
    </footer>
  );
}
