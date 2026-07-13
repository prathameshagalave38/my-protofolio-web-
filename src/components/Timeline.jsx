export default function Timeline({ children }) {
  return (
    <div className="space-y-8 relative before:absolute before:inset-0 before:right-auto before:left-4 before:w-0.5 before:bg-slate-800">
      {children}
    </div>
  );
}
