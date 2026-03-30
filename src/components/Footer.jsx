export default function Footer({ tasks, clearCompleted }) {
  return (
    <footer className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">
      <span>{tasks.length} Tasks remaining</span>
      <button
        onClick={clearCompleted}
        className="hover:text-slate-600 transition-colors"
      >
        Clear completed
      </button>
    </footer>
  );
}
