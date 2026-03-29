export default function Container({ children }) {
  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-slate-200 p-8">
      {children}
    </div>
  );
}
